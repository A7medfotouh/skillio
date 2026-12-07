namespace Skillio.Data.Entities;

public class RoadmapStep
{
    public int Id { get; set; }

    public int RoadmapPhaseId { get; set; }

    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public int SortOrder { get; set; }

    public RoadmapPhase RoadmapPhase { get; set; } = null!;
}
