using System.ComponentModel.DataAnnotations;

namespace Skillio.Services.DTOs.Authentication;

public class RegisterRequest
{
    [Required]
    [MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string LastName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MinLength(8)]
    public string Password { get; set; } = string.Empty;

    [Range(1, 4)]
    public int? AcademicYear { get; set; }

    [MaxLength(100)]
    public string? Faculty { get; set; }

    [MaxLength(100)]
    public string? University { get; set; }

    [Url]
    [RegularExpression(@"^https://(www\.)?linkedin\.com/.+$",
        ErrorMessage = "يجب إدخال رابط LinkedIn صحيح يبدأ بـ https://linkedin.com/")]
    public string? LinkedInUrl { get; set; }

    [Url]
    [RegularExpression(@"^https://(www\.)?github\.com/.+$",
        ErrorMessage = "يجب إدخال رابط GitHub صحيح يبدأ بـ https://github.com/")]
    public string? GitHubUrl { get; set; }
}