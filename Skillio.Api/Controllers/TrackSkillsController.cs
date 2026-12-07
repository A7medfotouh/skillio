using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Skillio.Services.Interfaces.TrackSkills;

namespace Skillio.Api.Controllers;

[ApiController]
[Route("api/Tracks/{trackId:int}/skills")]
[Authorize]
public class TrackSkillsController : ControllerBase
{
    private readonly ITrackSkillService _trackSkillService;

    public TrackSkillsController(ITrackSkillService trackSkillService)
    {
        _trackSkillService = trackSkillService;
    }

    [HttpGet]
    public async Task<IActionResult> GetTrackSkills(int trackId)
    {
        var skills = await _trackSkillService.GetTrackSkillsAsync(trackId);
        return Ok(skills);
    }
}
