using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Data.Entities;
using Skillio.Data.Enums;
using Skillio.Services.DTOs.Authentication;
using Skillio.Services.Exceptions;
using Skillio.Services.Interfaces.Authentication;

namespace Skillio.Services.Services.Authentication;

public class AuthService : IAuthService
{
    private static readonly TimeSpan ResendCooldown = TimeSpan.FromSeconds(60);

    private readonly UserManager<User> _userManager;
    private readonly AppDbContext _context;
    private readonly IEmailCodeService _emailCodeService;
    private readonly IEmailService _emailService;
    private readonly IJwtTokenService _jwtTokenService;

    public AuthService(
        UserManager<User> userManager,
        AppDbContext context,
        IEmailCodeService emailCodeService,
        IEmailService emailService,
        IJwtTokenService jwtTokenService)
    {
        _userManager = userManager;
        _context = context;
        _emailCodeService = emailCodeService;
        _emailService = emailService;
        _jwtTokenService = jwtTokenService;
    }

    public async Task<RegisterResponse> RegisterAsync(RegisterRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var existingUser = await _userManager.FindByEmailAsync(email);

        if (existingUser is not null)
            throw new BusinessException("البريد الإلكتروني مسجل بالفعل.");

        var user = new User
        {
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = email,
            UserName = email,
            Role = "Student",
            EmailConfirmed = false,
            IsBlocked = false,
            CreatedAt = DateTime.UtcNow
        };

        var result = await _userManager.CreateAsync(user, request.Password);

        if (!result.Succeeded)
        {
            var errors = string.Join(" ", result.Errors.Select(e => e.Description));
            throw new BusinessException(errors);
        }

        try
        {
            var profile = new StudentProfile
            {
                UserId = user.Id,
                AcademicYear = request.AcademicYear,
                Faculty = NormalizeOptional(request.Faculty),
                University = NormalizeOptional(request.University),
                LinkedInUrl = NormalizeOptional(request.LinkedInUrl),
                GitHubUrl = NormalizeOptional(request.GitHubUrl),
                UpdatedAt = DateTime.UtcNow
            };

            _context.StudentProfiles.Add(profile);
            await _context.SaveChangesAsync();
        }
        catch
        {
            await _userManager.DeleteAsync(user);
            throw;
        }

        // Keep the account if SMTP is temporarily unavailable. The user can request
        // another code from the verification screen without registering again.
        var emailSent = await TrySendVerificationCodeAsync(user.Id, email);

        return new RegisterResponse
        {
            Message = emailSent
                ? "تم إنشاء الحساب بنجاح. برجاء التحقق من بريدك الإلكتروني."
                : "تم إنشاء الحساب، لكن تعذر إرسال كود التأكيد حاليًا. يمكنك طلب إرساله مرة أخرى.",
            Email = email,
            RequiresEmailVerification = true,
            VerificationEmailSent = emailSent
        };
    }

    public async Task VerifyEmailAsync(VerifyEmailRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await _userManager.FindByEmailAsync(email);

        if (user is null)
            throw new BusinessException("الحساب غير موجود.");

        if (user.EmailConfirmed)
            throw new BusinessException("البريد الإلكتروني مفعل بالفعل.");

        var isCodeValid = await _emailCodeService.VerifyCodeAsync(
            user.Id, CodePurpose.VerifyEmail, request.Code);

        if (!isCodeValid)
            throw new BusinessException("الكود غير صحيح أو انتهت صلاحيته.");

        user.EmailConfirmed = true;
        var result = await _userManager.UpdateAsync(user);

        if (!result.Succeeded)
        {
            var errors = string.Join(" ", result.Errors.Select(e => e.Description));
            throw new BusinessException(errors);
        }

        await _emailCodeService.ConsumeCodeAsync(user.Id, CodePurpose.VerifyEmail);
    }

    public async Task ResendVerificationCodeAsync(ResendVerificationCodeRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await _userManager.FindByEmailAsync(email);

        // Return the same response for unknown, already-confirmed, and eligible users.
        // This avoids exposing which email addresses have accounts.
        if (user is null || user.EmailConfirmed)
            return;

        var createdAt = await _emailCodeService.GetCodeCreatedAtAsync(
            user.Id, CodePurpose.VerifyEmail);

        if (createdAt.HasValue &&
            DateTime.UtcNow - createdAt.Value < ResendCooldown)
        {
            throw new BusinessException("انتظر دقيقة قبل طلب كود جديد.");
        }

        var emailSent = await TrySendVerificationCodeAsync(user.Id, email);

        if (!emailSent)
            throw new BusinessException("تعذر إرسال البريد الإلكتروني حاليًا. حاول مرة أخرى.");
    }

    public async Task<AuthTokenResponse> LoginAsync(LoginRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await _userManager.FindByEmailAsync(email);

        if (user is null)
            throw new BusinessException("البريد الإلكتروني أو كلمة المرور غير صحيحة.");

        var isPasswordValid = await _userManager.CheckPasswordAsync(
            user, request.Password);

        if (!isPasswordValid)
            throw new BusinessException("البريد الإلكتروني أو كلمة المرور غير صحيحة.");

        if (!user.EmailConfirmed)
            throw new BusinessException("يجب تفعيل البريد الإلكتروني أولاً.");

        if (user.IsBlocked)
            throw new BusinessException("تم حظر هذا الحساب. لا يمكنك تسجيل الدخول.");

        return _jwtTokenService.GenerateToken(user.Id, user.Email!, user.Role);
    }

    public async Task ForgotPasswordAsync(ForgotPasswordRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await _userManager.FindByEmailAsync(email);

        if (user is null || !user.EmailConfirmed)
            return;

        var code = await _emailCodeService.GenerateCodeAsync(
            user.Id, CodePurpose.ResetPassword);

        await _emailService.SendCodeAsync(email, code, CodePurpose.ResetPassword);
    }

    public async Task ResetPasswordAsync(ResetPasswordRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await _userManager.FindByEmailAsync(email);

        if (user is null || !user.EmailConfirmed)
            throw new BusinessException("الكود غير صحيح أو انتهت صلاحيته.");

        var isCodeValid = await _emailCodeService.VerifyCodeAsync(
            user.Id, CodePurpose.ResetPassword, request.Code);

        if (!isCodeValid)
            throw new BusinessException("الكود غير صحيح أو انتهت صلاحيته.");

        var resetToken = await _userManager.GeneratePasswordResetTokenAsync(user);
        var result = await _userManager.ResetPasswordAsync(
            user, resetToken, request.NewPassword);

        if (!result.Succeeded)
        {
            var errors = string.Join(" ", result.Errors.Select(e => e.Description));
            throw new BusinessException(errors);
        }

        await _emailCodeService.ConsumeCodeAsync(user.Id, CodePurpose.ResetPassword);
    }

    private async Task<bool> TrySendVerificationCodeAsync(string userId, string email)
    {
        var code = await _emailCodeService.GenerateCodeAsync(
            userId, CodePurpose.VerifyEmail);

        try
        {
            await _emailService.SendCodeAsync(email, code, CodePurpose.VerifyEmail);
            return true;
        }
        catch
        {
            // Remove the unsent code so the user can retry immediately.
            await _emailCodeService.ConsumeCodeAsync(userId, CodePurpose.VerifyEmail);
            return false;
        }
    }

    private static string? NormalizeOptional(string? value)
    {
        return string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    }
}