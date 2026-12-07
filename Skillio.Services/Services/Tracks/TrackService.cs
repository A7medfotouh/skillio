using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Services.DTOs.Tracks;
using Skillio.Services.Interfaces.Tracks;

namespace Skillio.Services.Services.Tracks;

public class TrackService : ITrackService
{
    private readonly AppDbContext _context;

    public TrackService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<TrackResponse>> GetActiveTracksAsync()
    {
        return await _context.Tracks
            .AsNoTracking()
            .Where(track => track.IsActive)
            .OrderBy(track => track.SortOrder)
            .Select(track => new TrackResponse
            {
                Id = track.Id,
                Name = track.Name,
                ShortDescription = track.ShortDescription,
                Description = track.Description,
                IconKey = track.IconKey,
                SortOrder = track.SortOrder
            })
            .ToListAsync();
    }
}
