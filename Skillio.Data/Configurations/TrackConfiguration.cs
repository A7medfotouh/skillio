using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class TrackConfiguration : IEntityTypeConfiguration<Track>
{
    public void Configure(EntityTypeBuilder<Track> builder)
    {
        builder.HasKey(track => track.Id);

        builder.Property(track => track.Name)
            .IsRequired()
            .HasMaxLength(100);

        builder.HasIndex(track => track.Name)
            .IsUnique();

        builder.Property(track => track.ShortDescription)
            .IsRequired()
            .HasMaxLength(250);

        builder.Property(track => track.Description)
            .IsRequired();

        builder.Property(track => track.IconKey)
            .IsRequired()
            .HasMaxLength(50);

        builder.Property(track => track.SortOrder)
            .IsRequired();

        builder.Property(track => track.IsActive)
            .IsRequired();
    }
}
