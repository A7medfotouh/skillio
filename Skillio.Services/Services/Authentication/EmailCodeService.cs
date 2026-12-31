using System.Security.Cryptography;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Data.Entities;
using Skillio.Data.Enums;
using Skillio.Services.Interfaces.Authentication;

namespace Skillio.Services.Services.Authentication;

public class EmailCodeService : IEmailCodeService
{
    private const int ExpiryMinutes = 10;
    private const int MaxFailedAttempts = 5;

    private readonly AppDbContext _context;
    private readonly PasswordHasher<EmailCode> _passwordHasher = new();

    public EmailCodeService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<string> GenerateCodeAsync(
        string userId,
        CodePurpose purpose)
    {
        var existingCodes = await _context.EmailCodes
            .Where(code => code.UserId == userId && code.Purpose == purpose)
            .ToListAsync();

        _context.EmailCodes.RemoveRange(existingCodes);

        var plainCode = RandomNumberGenerator
            .GetInt32(0, 1_000_000)
            .ToString("D6");

        var emailCode = new EmailCode
        {
            UserId = userId,
            Purpose = purpose,
            ExpiresAt = DateTime.UtcNow.AddMinutes(ExpiryMinutes),
            FailedAttempts = 0,
            CreatedAt = DateTime.UtcNow
        };

        emailCode.CodeHash = _passwordHasher.HashPassword(
            emailCode,
            plainCode);

        _context.EmailCodes.Add(emailCode);
        await _context.SaveChangesAsync();

        return plainCode;
    }

    public async Task<bool> VerifyCodeAsync(
        string userId,
        CodePurpose purpose,
        string code)
    {
        var emailCode = await _context.EmailCodes
            .FirstOrDefaultAsync(item =>
                item.UserId == userId &&
                item.Purpose == purpose);

        if (emailCode is null)
            return false;

        if (emailCode.ExpiresAt <= DateTime.UtcNow ||
            emailCode.FailedAttempts >= MaxFailedAttempts)
        {
            _context.EmailCodes.Remove(emailCode);
            await _context.SaveChangesAsync();
            return false;
        }

        var result = _passwordHasher.VerifyHashedPassword(
            emailCode,
            emailCode.CodeHash,
            code);

        if (result == PasswordVerificationResult.Failed)
        {
            emailCode.FailedAttempts++;

            if (emailCode.FailedAttempts >= MaxFailedAttempts)
                _context.EmailCodes.Remove(emailCode);

            await _context.SaveChangesAsync();
            return false;
        }

        return true;
    }

    public async Task<DateTime?> GetCodeCreatedAtAsync(
        string userId,
        CodePurpose purpose)
    {
        return await _context.EmailCodes
            .Where(item => item.UserId == userId && item.Purpose == purpose)
            .Select(item => (DateTime?)item.CreatedAt)
            .FirstOrDefaultAsync();
    }

    public async Task ConsumeCodeAsync(
        string userId,
        CodePurpose purpose)
    {
        var emailCode = await _context.EmailCodes
            .FirstOrDefaultAsync(item =>
                item.UserId == userId &&
                item.Purpose == purpose);

        if (emailCode is null)
            return;

        _context.EmailCodes.Remove(emailCode);
        await _context.SaveChangesAsync();
    }
}