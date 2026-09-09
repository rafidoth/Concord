using System.Text.Json;
using concord_api.Features.QuestionSets.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace concord_api.Entities;

public class QuestionConfiguration : IEntityTypeConfiguration<Question>
{
    public void Configure(EntityTypeBuilder<Question> builder)
    {
        builder.HasKey(q => q.Id);

        builder.HasOne(q => q.QuestionSet)
            .WithMany(s => s.Questions)
            .HasForeignKey(q => q.SetId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Property(q => q.Spec)
            .HasColumnType("jsonb")
            .HasConversion(
                v => JsonSerializer.Serialize(v, JsonSerializerOptions.Default),
                v => JsonSerializer.Deserialize<QuestionSpec>(v, JsonSerializerOptions.Default)!
            );

        builder.HasIndex(q => new { q.SetId, q.Position })
            .IsUnique();
    }
}