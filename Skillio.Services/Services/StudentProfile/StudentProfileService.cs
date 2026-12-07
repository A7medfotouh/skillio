using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Data.Entities;
using Skillio.Services.DTOs.StudentProfile;
using Skillio.Services.Exceptions;
using Skillio.Services.Interfaces.StudentProfile;

namespace Skillio.Services.Services.StudentProfile;

public class StudentProfileService : IStudentProfileService
{
    private readonly AppDbContext _context;
    private readonly UserManager<User> _userManager;

    public StudentProfileService(
        AppDbContext context,
        UserManager<User> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    public async Task<StudentProfileResponse> GetMyProfileAsync(string userId)
    {
        var user = await GetStudentAsync(userId);

        var profile = await _context.StudentProfiles
            .AsNoTracking()
            .Include(profile => profile.MainTrack)
            .FirstOrDefaultAsync(profile => profile.UserId == userId);

        return MapToResponse(user, profile);
    }

    public async Task<StudentProfileResponse> UpdateMyProfileAsync(
        string userId,
        UpdateStudentProfileRequest request)
    {
        var user = await GetStudentAsync(userId);

        Track? track = null;

        if (request.MainTrackId.HasValue)
        {
            track = await _context.Tracks
                .FirstOrDefaultAsync(track =>
                    track.Id == request.MainTrackId.Value &&
                    track.IsActive);

            if (track is null)
                throw new BusinessException("التراك غير موجود أو غير متاح.");
        }

        var profile = await _context.StudentProfiles
            .FirstOrDefaultAsync(profile => profile.UserId == userId);

        if (profile is null)
        {
            profile = new Skillio.Data.Entities.StudentProfile
            {
                UserId = userId
            };

            _context.StudentProfiles.Add(profile);
        }

        profile.AcademicYear = request.AcademicYear;
        profile.Faculty = NormalizeOptional(request.Faculty);
        profile.University = NormalizeOptional(request.University);
        profile.Bio = NormalizeOptional(request.Bio);
        profile.LinkedInUrl = NormalizeOptional(request.LinkedInUrl);
        profile.GitHubUrl = NormalizeOptional(request.GitHubUrl);
        profile.MainTrackId = request.MainTrackId;
        profile.MainTrack = track;
        profile.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return MapToResponse(user, profile);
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

    private static string? NormalizeOptional(string? value)
    {
        return string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    }

    private static StudentProfileResponse MapToResponse(
        User user,
        Skillio.Data.Entities.StudentProfile? profile)
    {
        return new StudentProfileResponse
        {
            UserId = user.Id,
            FirstName = user.FirstName,
            LastName = user.LastName,
            AcademicYear = profile?.AcademicYear,
            Faculty = profile?.Faculty,
            University = profile?.University,
            Bio = profile?.Bio,
            PhotoPath = profile?.PhotoPath,
            LinkedInUrl = profile?.LinkedInUrl,
            GitHubUrl = profile?.GitHubUrl,
            MainTrackId = profile?.MainTrackId,
            MainTrackName = profile?.MainTrack?.Name,
            UpdatedAt = profile?.UpdatedAt
        };
    }
}

