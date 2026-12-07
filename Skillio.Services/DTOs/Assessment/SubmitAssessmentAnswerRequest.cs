using System.ComponentModel.DataAnnotations;

namespace Skillio.Services.DTOs.Assessment;

public class SubmitAssessmentAnswerRequest
{
    [Range(1, int.MaxValue)]
    public int QuestionId { get; set; }

    [Range(1, int.MaxValue)]
    public int SelectedOptionId { get; set; }
}
