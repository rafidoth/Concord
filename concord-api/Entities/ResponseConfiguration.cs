using System.Text.Json;
using concord_api.Features.QuestionSets.Domain.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace concord_api.Entities;

public class ResponseConfiguration : IEntityTypeConfiguration<Response>
{
    public void Configure(EntityTypeBuilder<Response> builder)
    {
        builder.HasKey(r => r.Id);

        builder.HasOne(r => r.Attempt)
            .WithMany(a => a.Responses)
            .HasForeignKey(r => r.AttemptId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(r => r.Question)
            .WithMany()
            .HasForeignKey(r => r.QuestionId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasIndex(r => new { r.AttemptId, r.QuestionId }).IsUnique();

        builder.Property(r => r.Submission)
            .HasColumnType("jsonb")
            .HasConversion(
                v => JsonSerializer.Serialize(v, JsonSerializerOptions.Default),
                v => JsonSerializer.Deserialize<Submission>(v, JsonSerializerOptions.Default)!
            );
    }
}