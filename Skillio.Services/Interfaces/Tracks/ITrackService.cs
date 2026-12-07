using Skillio.Services.DTOs.Tracks;

namespace Skillio.Services.Interfaces.Tracks;

public interface ITrackService
{
    Task<List<TrackResponse>> GetActiveTracksAsync();
}
