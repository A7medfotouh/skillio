namespace Skillio.Services.DTOs.Skills;

public class SkillResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Category { get; set; }
}
