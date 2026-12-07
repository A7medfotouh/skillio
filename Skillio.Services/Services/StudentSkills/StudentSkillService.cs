using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Data.Entities;
using Skillio.Services.DTOs.StudentSkills;
using Skillio.Services.Exceptions;
using Skillio.Services.Interfaces.StudentSkills;

namespace Skillio.Services.Services.StudentSkills;

public class StudentSkillService : IStudentSkillService
{
    private readonly AppDbContext _context;
    private readonly UserManager<User> _userManager;

    public StudentSkillService(
        AppDbContext context,
        UserManager<User> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    public async Task<List<StudentSkillResponse>> GetMySkillsAsync(
        string userId)
    {
        await GetStudentAsync(userId);

        return await _context.StudentSkills
            .AsNoTracking()
            .Where(studentSkill => studentSkill.UserId == userId)
            .OrderBy(studentSkill => studentSkill.Skill.Name)
            .Select(studentSkill => new StudentSkillResponse
            {
                SkillId = studentSkill.SkillId,
                SkillName = studentSkill.Skill.Name,
                Category = studentSkill.Skill.Category
            })
            .ToListAsync();
    }

    public async Task<StudentSkillResponse> AddSkillAsync(
        string userId,
        AddStudentSkillRequest request)
    {
        await GetStudentAsync(userId);

        var skill = await _context.Skills
            .FirstOrDefaultAsync(skill =>
                skill.Id == request.SkillId &&
                skill.IsActive);

        if (skill is null)
            throw new BusinessException("المهارة غير موجودة أو غير متاحة.");

        var alreadyExists = await _context.StudentSkills
            .AnyAsync(studentSkill =>
                studentSkill.UserId == userId &&
                studentSkill.SkillId == request.SkillId);

        if (alreadyExists)
            throw new BusinessException("المهارة مضافة بالفعل.");

        var studentSkill = new StudentSkill
        {
            UserId = userId,
            SkillId = request.SkillId
        };

        _context.StudentSkills.Add(studentSkill);

        await _context.SaveChangesAsync();

        return new StudentSkillResponse
        {
            SkillId = skill.Id,
            SkillName = skill.Name,
            Category = skill.Category
        };
    }

    public async Task RemoveSkillAsync(string userId, int skillId)
    {
        await GetStudentAsync(userId);

        var studentSkill = await _context.StudentSkills
            .FirstOrDefaultAsync(studentSkill =>
                studentSkill.UserId == userId &&
                studentSkill.SkillId == skillId);

        if (studentSkill is null)
            throw new BusinessException("المهارة غير موجودة في قائمة مهاراتك.");

        _context.StudentSkills.Remove(studentSkill);

        await _context.SaveChangesAsync();
    }

    private async Task<User> GetStudentAsync(string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);

        if (user is null)
            throw new BusinessException("المستخدم غير موجود.");

        if (user.Role != "Student")
            throw new BusinessException("هذه الخدمة متاحة للطلاب فقط.");

        if (user.IsBlocked)
            throw new BusinessException("هذا الحساب محظور.");

        return user;
    }
}
