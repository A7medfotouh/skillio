namespace Skillio.Services.DTOs.Authentication;

public class AuthTokenResponse
{
    public string AccessToken { get; set; } = string.Empty;

    public DateTime ExpiresAt { get; set; }

    public string TokenType { get; set; } = "Bearer";
}
