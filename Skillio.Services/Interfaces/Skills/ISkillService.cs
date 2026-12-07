using Skillio.Services.DTOs.Skills;

namespace Skillio.Services.Interfaces.Skills;

public interface ISkillService
{
    Task<List<SkillResponse>> GetActiveSkillsAsync();
}
