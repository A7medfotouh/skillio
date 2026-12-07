namespace Skillio.Data.Entities;

public class Track
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string ShortDescription { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string IconKey { get; set; } = string.Empty;

    public int SortOrder { get; set; }

    public bool IsActive { get; set; } = true;

    public ICollection<StudentProfile> StudentProfiles { get; set; }
        = new HashSet<StudentProfile>();

    public ICollection<TrackSkill> TrackSkills { get; set; }
        = new HashSet<TrackSkill>();

    public ICollection<RoadmapPhase> RoadmapPhases { get; set; }
        = new HashSet<RoadmapPhase>();

    public ICollection<OptionTrackWeight> OptionTrackWeights { get; set; } = new List<OptionTrackWeight>();

    public ICollection<AssessmentAttempt> RecommendedAssessmentAttempts { get; set; } = new List<AssessmentAttempt>();
}


