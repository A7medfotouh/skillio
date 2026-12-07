using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class AssessmentAttemptConfiguration : IEntityTypeConfiguration<AssessmentAttempt>
{
    public void Configure(EntityTypeBuilder<AssessmentAttempt> builder)
    {
        builder.ToTable("AssessmentAttempts", table =>
        {
            table.HasCheckConstraint(
                "CK_AssessmentAttempts_RecommendationScore",
                "[RecommendationScore] IS NULL OR ([RecommendationScore] >= 0 AND [RecommendationScore] <= 100)");
        });

        builder.HasKey(a => a.Id);

        builder.Property(a => a.UserId)
            .IsRequired();

        builder.Property(a => a.Status)
            .HasConversion<string>()
            .HasMaxLength(20)
            .IsRequired();

        builder.Property(a => a.StartedAt)
            .IsRequired();

        builder.Property(a => a.RecommendationScore)
            .HasPrecision(5, 2);

        builder.Property(a => a.RecommendationReason)
            .HasMaxLength(1000);

        builder.HasIndex(a => a.UserId)
            .IsUnique();

        builder.HasOne(a => a.User)
            .WithMany(u => u.AssessmentAttempts)
            .HasForeignKey(a => a.UserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(a => a.RecommendedTrack)
            .WithMany(t => t.RecommendedAssessmentAttempts)
            .HasForeignKey(a => a.RecommendedTrackId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
