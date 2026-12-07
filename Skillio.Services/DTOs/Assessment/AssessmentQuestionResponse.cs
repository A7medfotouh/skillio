namespace Skillio.Services.DTOs.Assessment;

public class AssessmentQuestionResponse
{
    public int Id { get; set; }
    public string Text { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public int? SelectedOptionId { get; set; }
    public List<QuestionOptionResponse> Options { get; set; } = new();
}

