using Skillio.Data.Entities.Enums;

namespace Skillio.Data.Entities;

public class AssessmentAttempt
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;

    public AssessmentAttemptStatus Status { get; set; } = AssessmentAttemptStatus.InProgress;
    public DateTime StartedAt { get; set; }
    public DateTime? CompletedAt { get; set; }

    public int? RecommendedTrackId { get; set; }
    public decimal? RecommendationScore { get; set; }
    public string? RecommendationReason { get; set; }

    public User User { get; set; } = null!;
    public Track? RecommendedTrack { get; set; }
    public ICollection<AttemptAnswer> Answers { get; set; } = new List<AttemptAnswer>();
}
