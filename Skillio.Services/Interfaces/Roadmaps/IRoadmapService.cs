using Skillio.Services.DTOs.Roadmaps;

namespace Skillio.Services.Interfaces.Roadmaps;

public interface IRoadmapService
{
    Task<TrackRoadmapResponse> GetTrackRoadmapAsync(int trackId);
}
