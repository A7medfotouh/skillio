using System.ComponentModel.DataAnnotations;

namespace Skillio.Services.DTOs.Authentication;

public class ResendVerificationCodeRequest
{
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;
}