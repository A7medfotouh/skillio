
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class EmailCodeConfiguration : IEntityTypeConfiguration<EmailCode>
{
    public void Configure(EntityTypeBuilder<EmailCode> builder)
    {
        builder.HasKey(code => code.Id);

        builder.Property(code => code.UserId)
            .IsRequired();

        builder.Property(code => code.Purpose)
            .HasConversion<string>()
            .IsRequired()
            .HasMaxLength(30);

        builder.Property(code => code.CodeHash)
            .IsRequired()
            .HasMaxLength(500);

        builder.Property(code => code.ExpiresAt)
            .IsRequired();

        builder.Property(code => code.FailedAttempts)
            .IsRequired()
            .HasDefaultValue(0);

        builder.Property(code => code.CreatedAt)
            .IsRequired();

        builder.HasOne(code => code.User)
            .WithMany()
            .HasForeignKey(code => code.UserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasIndex(code => new
        {
            code.UserId,
            code.Purpose
        });
    }
}
