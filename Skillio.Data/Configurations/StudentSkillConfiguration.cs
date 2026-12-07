using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Skillio.Data.Entities;

namespace Skillio.Data.Configurations;

public class StudentSkillConfiguration : IEntityTypeConfiguration<StudentSkill>
{
    public void Configure(EntityTypeBuilder<StudentSkill> builder)
    {
        builder.HasKey(studentSkill => new
        {
            studentSkill.UserId,
            studentSkill.SkillId
        });

        builder.HasOne(studentSkill => studentSkill.User)
            .WithMany()
            .HasForeignKey(studentSkill => studentSkill.UserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(studentSkill => studentSkill.Skill)
            .WithMany()
            .HasForeignKey(studentSkill => studentSkill.SkillId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
