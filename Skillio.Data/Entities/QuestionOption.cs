namespace Skillio.Data.Entities;

public class QuestionOption
{
    public int Id { get; set; }
    public int QuestionId { get; set; }
    public string Text { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public bool IsNeutral { get; set; }

    public AssessmentQuestion Question { get; set; } = null!;
    public ICollection<OptionTrackWeight> TrackWeights { get; set; } = new List<OptionTrackWeight>();
    public ICollection<AttemptAnswer> AttemptAnswers { get; set; } = new List<AttemptAnswer>();
}
