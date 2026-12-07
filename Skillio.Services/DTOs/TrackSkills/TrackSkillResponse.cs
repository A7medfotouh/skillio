namespace Skillio.Services.DTOs.TrackSkills;

public class TrackSkillResponse
{
    public int SkillId { get; set; }
    public string SkillName { get; set; } = string.Empty;
    public string? Category { get; set; }
    public string Priority { get; set; } = string.Empty;
    public string Level { get; set; } = string.Empty;
}
