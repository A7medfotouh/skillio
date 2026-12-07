using Skillio.Services.DTOs.Assessment;

namespace Skillio.Services.Interfaces.Assessment;

public interface IAssessmentService
{
    Task<List<AssessmentQuestionResponse>> StartOrResumeAsync(string userId);

    Task<List<AssessmentQuestionResponse>> GetQuestionsAsync(string userId);

    Task SaveAnswerAsync(
        string userId,
        SubmitAssessmentAnswerRequest request);

    Task<AssessmentResultResponse> CompleteAsync(string userId);
}
