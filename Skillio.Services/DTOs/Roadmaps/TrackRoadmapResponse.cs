namespace Skillio.Services.DTOs.Roadmaps;

public class TrackRoadmapResponse
{
    public int TrackId { get; set; }
    public string TrackName { get; set; } = string.Empty;
    public List<RoadmapPhaseResponse> Phases { get; set; } = new();
}
