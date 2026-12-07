using Skillio.Services.DTOs.StudentSkills;

namespace Skillio.Services.Interfaces.StudentSkills;

public interface IStudentSkillService
{
    Task<List<StudentSkillResponse>> GetMySkillsAsync(string userId);

    Task<StudentSkillResponse> AddSkillAsync(
        string userId,
        AddStudentSkillRequest request);

    Task RemoveSkillAsync(string userId, int skillId);
}
