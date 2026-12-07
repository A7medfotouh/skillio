using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Skillio.Services.DTOs.Assessment;
using Skillio.Services.Interfaces.Assessment;

namespace Skillio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AssessmentController : ControllerBase
{
    private readonly IAssessmentService _assessmentService;

    public AssessmentController(IAssessmentService assessmentService)
    {
        _assessmentService = assessmentService;
    }

    [HttpPost("start")]
    public async Task<IActionResult> StartOrResume()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized();
        }

        var questions = await _assessmentService.StartOrResumeAsync(userId);

        return Ok(questions);
    }

    [HttpGet("questions")]
    public async Task<IActionResult> GetQuestions()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized();
        }

        var questions = await _assessmentService.GetQuestionsAsync(userId);

        return Ok(questions);
    }

    [HttpPost("answers")]
    public async Task<IActionResult> SaveAnswer(
        [FromBody] SubmitAssessmentAnswerRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized();
        }

        await _assessmentService.SaveAnswerAsync(userId, request);

        return Ok(new
        {
            message = "تم حفظ الإجابة بنجاح."
        });
    }

    [HttpPost("complete")]
    public async Task<IActionResult> Complete()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized();
        }

        var result = await _assessmentService.CompleteAsync(userId);

        return Ok(result);
    }
}
