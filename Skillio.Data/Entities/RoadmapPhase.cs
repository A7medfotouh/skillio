namespace Skillio.Data.Entities;

public class RoadmapPhase
{
    public int Id { get; set; }

    public int TrackId { get; set; }

    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public int SortOrder { get; set; }

    public Track Track { get; set; } = null!;

    public ICollection<RoadmapStep> Steps { get; set; }
        = new HashSet<RoadmapStep>();
}
