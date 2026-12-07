namespace Skillio.Services.DTOs.Roadmaps;

public class RoadmapPhaseResponse
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public List<RoadmapStepResponse> Steps { get; set; } = new();
}
