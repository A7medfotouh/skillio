using Skillio.Data.Enums;

namespace Skillio.Services.Interfaces.Authentication;

public interface IEmailCodeService
{
    Task<string> GenerateCodeAsync(string userId, CodePurpose purpose);

    Task<bool> VerifyCodeAsync(string userId, CodePurpose purpose, string code);

    Task ConsumeCodeAsync(string userId, CodePurpose purpose);
}
