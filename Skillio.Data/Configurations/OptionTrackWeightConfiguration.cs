using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class OptionTrackWeightConfiguration : IEntityTypeConfiguration<OptionTrackWeight>
{
    public void Configure(EntityTypeBuilder<OptionTrackWeight> builder)
    {
        builder.ToTable("OptionTrackWeights", table =>
        {
            table.HasCheckConstraint(
                "CK_OptionTrackWeights_Weight",
                "[Weight] > 0 AND [Weight] <= 100");
        });

        builder.HasKey(w => new { w.QuestionOptionId, w.TrackId });

        builder.Property(w => w.Weight)
            .IsRequired();

        builder.HasOne(w => w.QuestionOption)
            .WithMany(o => o.TrackWeights)
            .HasForeignKey(w => w.QuestionOptionId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(w => w.Track)
            .WithMany(t => t.OptionTrackWeights)
            .HasForeignKey(w => w.TrackId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
