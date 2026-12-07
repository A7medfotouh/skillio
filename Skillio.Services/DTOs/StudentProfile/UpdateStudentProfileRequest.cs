using System.ComponentModel.DataAnnotations;

namespace Skillio.Services.DTOs.StudentProfile;

public class UpdateStudentProfileRequest
{
    [Range(1, 4)]
    public int? AcademicYear { get; set; }

    [MaxLength(100)]
    public string? Faculty { get; set; }

    [MaxLength(100)]
    public string? University { get; set; }

    [MaxLength(300)]
    public string? Bio { get; set; }

    [Url]
    public string? LinkedInUrl { get; set; }

    [Url]
    public string? GitHubUrl { get; set; }

    public int? MainTrackId { get; set; }
}
