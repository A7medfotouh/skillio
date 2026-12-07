namespace Skillio.Data.Entities;

public class AttemptAnswer
{
    public int AttemptId { get; set; }
    public int QuestionId { get; set; }
    public int SelectedOptionId { get; set; }
    public DateTime AnsweredAt { get; set; }

    public AssessmentAttempt Attempt { get; set; } = null!;
    public AssessmentQuestion Question { get; set; } = null!;
    public QuestionOption SelectedOption { get; set; } = null!;
}
