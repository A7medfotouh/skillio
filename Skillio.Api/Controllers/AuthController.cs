using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Skillio.Services.DTOs.Authentication;
using Skillio.Services.Interfaces.Authentication;

namespace Skillio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[AllowAnonymous]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request)
    {
        var response = await _authService.RegisterAsync(request);
        return Ok(response);
    }

    [HttpPost("verify-email")]
    public async Task<IActionResult> VerifyEmail(VerifyEmailRequest request)
    {
        await _authService.VerifyEmailAsync(request);

        return Ok(new
        {
            message = "تم تفعيل البريد الإلكتروني بنجاح."
        });
    }

    [HttpPost("resend-verification-code")]
    public async Task<IActionResult> ResendVerificationCode(
        ResendVerificationCodeRequest request)
    {
        await _authService.ResendVerificationCodeAsync(request);

        return Ok(new
        {
            message = "إذا كان الحساب موجودًا وغير مفعل، فسيتم إرسال كود جديد."
        });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var response = await _authService.LoginAsync(request);
        return Ok(response);
    }

    [HttpPost("forgot-password")]
    public async Task<IActionResult> ForgotPassword(ForgotPasswordRequest request)
    {
        await _authService.ForgotPasswordAsync(request);

        return Ok(new
        {
            message = "إذا كان البريد الإلكتروني مسجلاً، فسيتم إرسال كود استعادة كلمة المرور."
        });
    }

    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword(ResetPasswordRequest request)
    {
        await _authService.ResetPasswordAsync(request);

        return Ok(new
        {
            message = "تم تغيير كلمة المرور بنجاح."
        });
    }
}