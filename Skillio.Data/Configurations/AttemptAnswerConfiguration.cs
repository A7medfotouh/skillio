using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class AttemptAnswerConfiguration : IEntityTypeConfiguration<AttemptAnswer>
{
    public void Configure(EntityTypeBuilder<AttemptAnswer> builder)
    {
        builder.ToTable("AttemptAnswers");

        builder.HasKey(a => new { a.AttemptId, a.QuestionId });

        builder.Property(a => a.AnsweredAt)
            .IsRequired();

        builder.HasOne(a => a.Attempt)
            .WithMany(a => a.Answers)
            .HasForeignKey(a => a.AttemptId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(a => a.Question)
            .WithMany(q => q.AttemptAnswers)
            .HasForeignKey(a => a.QuestionId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(a => a.SelectedOption)
            .WithMany(o => o.AttemptAnswers)
            .HasForeignKey(a => new { a.QuestionId, a.SelectedOptionId })
            .HasPrincipalKey(o => new { o.QuestionId, o.Id })
            .OnDelete(DeleteBehavior.Restrict);
    }
}
