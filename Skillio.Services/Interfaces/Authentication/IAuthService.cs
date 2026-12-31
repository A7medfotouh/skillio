using Skillio.Services.DTOs.Authentication;

namespace Skillio.Services.Interfaces.Authentication;

public interface IAuthService
{
    Task<RegisterResponse> RegisterAsync(RegisterRequest request);

    Task VerifyEmailAsync(VerifyEmailRequest request);

    Task ResendVerificationCodeAsync(ResendVerificationCodeRequest request);

    Task<AuthTokenResponse> LoginAsync(LoginRequest request);

    Task ForgotPasswordAsync(ForgotPasswordRequest request);

    Task ResetPasswordAsync(ResetPasswordRequest request);
}