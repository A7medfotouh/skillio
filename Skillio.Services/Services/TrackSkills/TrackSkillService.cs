using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Services.DTOs.TrackSkills;
using Skillio.Services.Exceptions;
using Skillio.Services.Interfaces.TrackSkills;

namespace Skillio.Services.Services.TrackSkills;

public class TrackSkillService : ITrackSkillService
{
    private readonly AppDbContext _context;

    public TrackSkillService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<TrackSkillResponse>> GetTrackSkillsAsync(int trackId)
    {
        var trackExists = await _context.Tracks
            .AnyAsync(t => t.Id == trackId && t.IsActive);

        if (!trackExists)
        {
            throw new BusinessException("التراك غير موجود أو غير متاح.");
        }

        return await _context.TrackSkills
            .AsNoTracking()
            .Where(ts =>
                ts.TrackId == trackId &&
                ts.Skill.IsActive)
            .OrderBy(ts => ts.Priority)
            .ThenBy(ts => ts.Skill.Name)
            .Select(ts => new TrackSkillResponse
            {
                SkillId = ts.SkillId,
                SkillName = ts.Skill.Name,
                Category = ts.Skill.Category,
                Priority = ts.Priority.ToString(),
                Level = ts.Level.ToString()
            })
            .ToListAsync();
    }
}
