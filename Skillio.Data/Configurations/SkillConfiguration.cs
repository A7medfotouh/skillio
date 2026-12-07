using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class SkillConfiguration : IEntityTypeConfiguration<Skill>
{
    public void Configure(EntityTypeBuilder<Skill> builder)
    {
        builder.HasKey(skill => skill.Id);

        builder.Property(skill => skill.Name)
            .IsRequired()
            .HasMaxLength(100);

        builder.HasIndex(skill => skill.Name)
            .IsUnique();

        builder.Property(skill => skill.Category)
            .HasMaxLength(100);

        builder.Property(skill => skill.IsActive)
            .IsRequired();
    }
}
