using Skillio.Services.DTOs.TrackSkills;

namespace Skillio.Services.Interfaces.TrackSkills;

public interface ITrackSkillService
{
    Task<List<TrackSkillResponse>> GetTrackSkillsAsync(int trackId);
}
