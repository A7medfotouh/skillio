using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Services.DTOs.Skills;
using Skillio.Services.Interfaces.Skills;

namespace Skillio.Services.Services.Skills;

public class SkillService : ISkillService
{
    private readonly AppDbContext _context;

    public SkillService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<SkillResponse>> GetActiveSkillsAsync()
    {
        return await _context.Skills
            .AsNoTracking()
            .Where(skill => skill.IsActive)
            .OrderBy(skill => skill.Name)
            .Select(skill => new SkillResponse
            {
                Id = skill.Id,
                Name = skill.Name,
                Category = skill.Category
            })
            .ToListAsync();
    }
}
