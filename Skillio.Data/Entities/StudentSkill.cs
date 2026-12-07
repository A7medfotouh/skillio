namespace Skillio.Data.Entities;

public class StudentSkill
{
    public string UserId { get; set; } = string.Empty;

    public int SkillId { get; set; }

    public User User { get; set; } = null!;

    public Skill Skill { get; set; } = null!;
}
