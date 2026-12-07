namespace Skillio.Services.DTOs.Assessment;

public class AssessmentResultResponse
{
    public bool HasRecommendation { get; set; }
    public int? RecommendedTrackId { get; set; }
    public string? RecommendedTrackName { get; set; }
    public decimal? Score { get; set; }
    public string? Reason { get; set; }
    public int AnsweredQuestions { get; set; }
    public int RequiredAnswers { get; set; } = 6;
}
