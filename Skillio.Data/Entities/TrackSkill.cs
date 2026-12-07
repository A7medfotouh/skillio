namespace Skillio.Data.Entities;

public class TrackSkill
{
    public int TrackId { get; set; }
    public int SkillId { get; set; }

    public TrackSkillPriority Priority { get; set; }
    public SkillLevel Level { get; set; }

    public Track Track { get; set; } = null!;
    public Skill Skill { get; set; } = null!;
}

public enum TrackSkillPriority
{
    Core = 1,
    Recommended = 2,
    Optional = 3
}

public enum SkillLevel
{
    Beginner = 1,
    Intermediate = 2,
    Advanced = 3
}
