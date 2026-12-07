using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class TrackSkillConfiguration : IEntityTypeConfiguration<TrackSkill>
{
    public void Configure(EntityTypeBuilder<TrackSkill> builder)
    {
        builder.ToTable("TrackSkills");

        builder.HasKey(ts => new { ts.TrackId, ts.SkillId });

        builder.Property(ts => ts.Priority)
            .HasConversion<string>()
            .HasMaxLength(20)
            .IsRequired();

        builder.Property(ts => ts.Level)
            .HasConversion<string>()
            .HasMaxLength(20)
            .IsRequired();

        builder.HasOne(ts => ts.Track)
            .WithMany(t => t.TrackSkills)
            .HasForeignKey(ts => ts.TrackId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(ts => ts.Skill)
            .WithMany(s => s.TrackSkills)
            .HasForeignKey(ts => ts.SkillId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
