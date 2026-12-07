using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class QuestionOptionConfiguration : IEntityTypeConfiguration<QuestionOption>
{
    public void Configure(EntityTypeBuilder<QuestionOption> builder)
    {
        builder.ToTable("QuestionOptions");

        builder.HasKey(o => o.Id);

        builder.Property(o => o.Text)
            .IsRequired()
            .HasMaxLength(500);

        builder.Property(o => o.SortOrder)
            .IsRequired();

        builder.Property(o => o.IsNeutral)
            .IsRequired();

        builder.HasAlternateKey(o => new { o.QuestionId, o.Id });

        builder.HasIndex(o => new { o.QuestionId, o.SortOrder })
            .IsUnique();

        builder.HasOne(o => o.Question)
            .WithMany(q => q.Options)
            .HasForeignKey(o => o.QuestionId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
