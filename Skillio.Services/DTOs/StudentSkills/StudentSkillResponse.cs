namespace Skillio.Services.DTOs.StudentSkills;

public class StudentSkillResponse
{
    public int SkillId { get; set; }
    public string SkillName { get; set; } = string.Empty;
    public string? Category { get; set; }
}
