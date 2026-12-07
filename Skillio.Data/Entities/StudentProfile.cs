namespace Skillio.Data.Entities;

public class StudentProfile
{
    public string UserId { get; set; } = string.Empty;

    public int? AcademicYear { get; set; }

    public string? Faculty { get; set; }

    public string? University { get; set; }

    public string? Bio { get; set; }

    public string? PhotoPath { get; set; }

    public string? LinkedInUrl { get; set; }

    public string? GitHubUrl { get; set; }

    public int? MainTrackId { get; set; }

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public User User { get; set; } = null!;

    public Track? MainTrack { get; set; }
}
