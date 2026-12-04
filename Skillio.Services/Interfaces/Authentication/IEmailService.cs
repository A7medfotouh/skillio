using Skillio.Data.Enums;

namespace Skillio.Services.Interfaces.Authentication;

public interface IEmailService
{
    Task SendCodeAsync(string email, string code, CodePurpose purpose);
}
