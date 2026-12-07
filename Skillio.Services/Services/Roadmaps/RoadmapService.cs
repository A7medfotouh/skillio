using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Services.DTOs.Roadmaps;
using Skillio.Services.Exceptions;
using Skillio.Services.Interfaces.Roadmaps;

namespace Skillio.Services.Services.Roadmaps;

public class RoadmapService : IRoadmapService
{
    private readonly AppDbContext _context;

    public RoadmapService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<TrackRoadmapResponse> GetTrackRoadmapAsync(int trackId)
    {
        var roadmap = await _context.Tracks
            .AsNoTracking()
            .Where(t => t.Id == trackId && t.IsActive)
            .Select(t => new TrackRoadmapResponse
            {
                TrackId = t.Id,
                TrackName = t.Name,
                Phases = t.RoadmapPhases
                    .OrderBy(p => p.SortOrder)
                    .Select(p => new RoadmapPhaseResponse
                    {
                        Id = p.Id,
                        Title = p.Title,
                        Description = p.Description,
                        SortOrder = p.SortOrder,
                        Steps = p.Steps
                            .OrderBy(s => s.SortOrder)
                            .Select(s => new RoadmapStepResponse
                            {
                                Id = s.Id,
                                Title = s.Title,
                                Description = s.Description,
                                SortOrder = s.SortOrder
                            })
                            .ToList()
                    })
                    .ToList()
            })
            .FirstOrDefaultAsync();

        if (roadmap is null)
        {
            throw new BusinessException("التراك غير موجود أو غير متاح.");
        }

        return roadmap;
    }
}
