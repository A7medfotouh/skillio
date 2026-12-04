using System.ComponentModel.DataAnnotations;

namespace Skillio.Services.DTOs.Authentication;

public class ForgotPasswordRequest
{
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;
}
