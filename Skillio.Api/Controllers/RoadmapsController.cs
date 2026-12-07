using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Skillio.Services.Interfaces.Roadmaps;

namespace Skillio.Api.Controllers;

[ApiController]
[Route("api/Tracks/{trackId:int}/roadmap")]
[Authorize]
public class RoadmapsController : ControllerBase
{
    private readonly IRoadmapService _roadmapService;

    public RoadmapsController(IRoadmapService roadmapService)
    {
        _roadmapService = roadmapService;
    }

    [HttpGet]
    public async Task<IActionResult> GetTrackRoadmap(int trackId)
    {
        var roadmap = await _roadmapService.GetTrackRoadmapAsync(trackId);
        return Ok(roadmap);
    }
}
