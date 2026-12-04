
using Skillio.Data.Enums;

namespace Skillio.Data.Entities;

public class EmailCode
{
    public int Id { get; set; }

    public string UserId { get; set; } = string.Empty;

    public CodePurpose Purpose { get; set; }

    public string CodeHash { get; set; } = string.Empty;

    public DateTime ExpiresAt { get; set; }

    public int FailedAttempts { get; set; } = 0;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public User User { get; set; } = null!;
}
