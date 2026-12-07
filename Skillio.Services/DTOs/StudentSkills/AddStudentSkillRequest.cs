using System.ComponentModel.DataAnnotations;

namespace Skillio.Services.DTOs.StudentSkills;

public class AddStudentSkillRequest
{
    [Range(1, int.MaxValue)]
    public int SkillId { get; set; }
}
