namespace Skillio.Services.DTOs.StudentProfile;

public class StudentProfileResponse
{
    public string UserId { get; set; } = string.Empty;

    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public int? AcademicYear { get; set; }

    public string? Faculty { get; set; }

    public string? University { get; set; }

    public string? Bio { get; set; }

    public string? PhotoPath { get; set; }

    public string? LinkedInUrl { get; set; }

    public string? GitHubUrl { get; set; }

    public int? MainTrackId { get; set; }

    public string? MainTrackName { get; set; }

    public DateTime? UpdatedAt { get; set; }
}

