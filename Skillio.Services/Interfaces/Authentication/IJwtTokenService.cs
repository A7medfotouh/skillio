using Skillio.Services.DTOs.Authentication;

namespace Skillio.Services.Interfaces.Authentication;

public interface IJwtTokenService
{
    AuthTokenResponse GenerateToken(
        string userId,
        string email,
        string role);
}
