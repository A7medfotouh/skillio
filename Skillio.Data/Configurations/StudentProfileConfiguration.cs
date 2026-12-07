using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class StudentProfileConfiguration : IEntityTypeConfiguration<StudentProfile>
{
    public void Configure(EntityTypeBuilder<StudentProfile> builder)
    {
        builder.HasKey(profile => profile.UserId);

        builder.Property(profile => profile.Bio)
            .HasMaxLength(300);

        builder.Property(profile => profile.UpdatedAt)
            .IsRequired();

        builder.HasOne(profile => profile.User)
            .WithOne()
            .HasForeignKey<StudentProfile>(profile => profile.UserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(profile => profile.MainTrack)
            .WithMany(track => track.StudentProfiles)
            .HasForeignKey(profile => profile.MainTrackId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
