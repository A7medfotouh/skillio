using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Skillio.Services.DTOs.StudentProfile;
using Skillio.Services.Interfaces.StudentProfile;

namespace Skillio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StudentProfileController : ControllerBase
{
    private readonly IStudentProfileService _studentProfileService;

    public StudentProfileController(
        IStudentProfileService studentProfileService)
    {
        _studentProfileService = studentProfileService;
    }

    [HttpGet("me")]
    public async Task<IActionResult> GetMyProfile()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
            return Unauthorized();

        var response = await _studentProfileService.GetMyProfileAsync(userId);

        return Ok(response);
    }

    [HttpPut("me")]
    public async Task<IActionResult> UpdateMyProfile(
        UpdateStudentProfileRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
            return Unauthorized();

        var response = await _studentProfileService.UpdateMyProfileAsync(
            userId,
            request);

        return Ok(response);
    }
}
