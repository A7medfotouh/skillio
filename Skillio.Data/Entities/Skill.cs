namespace Skillio.Data.Entities;

public class Skill
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Category { get; set; }
    public bool IsActive { get; set; } = true;

    public ICollection<TrackSkill> TrackSkills { get; set; }
        = new HashSet<TrackSkill>();
}
