namespace Skillio.Services.DTOs.Authentication;

public class RegisterResponse
{
    public string Message { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public bool RequiresEmailVerification { get; set; } = true;

    public bool VerificationEmailSent { get; set; }
}