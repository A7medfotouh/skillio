using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Skillio.Services.DTOs.StudentSkills;
using Skillio.Services.Interfaces.StudentSkills;

namespace Skillio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StudentSkillsController : ControllerBase
{
    private readonly IStudentSkillService _studentSkillService;

    public StudentSkillsController(IStudentSkillService studentSkillService)
    {
        _studentSkillService = studentSkillService;
    }

    [HttpGet("me")]
    public async Task<IActionResult> GetMySkills()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
            return Unauthorized();

        var skills = await _studentSkillService.GetMySkillsAsync(userId);

        return Ok(skills);
    }

    [HttpPost("me")]
    public async Task<IActionResult> AddSkill(
        [FromBody] AddStudentSkillRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
            return Unauthorized();

        var skill = await _studentSkillService.AddSkillAsync(userId, request);

        return Ok(skill);
    }

    [HttpDelete("me/{skillId:int}")]
    public async Task<IActionResult> RemoveSkill(int skillId)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
            return Unauthorized();

        await _studentSkillService.RemoveSkillAsync(userId, skillId);

        return NoContent();
    }
}
