namespace Skillio.Services.DTOs.Assessment;

public class QuestionOptionResponse
{
    public int Id { get; set; }
    public string Text { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}
