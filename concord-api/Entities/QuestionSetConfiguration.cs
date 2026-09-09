using System.Text.Json;
using concord_api.Features.QuestionSets.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace concord_api.Entities;

public class QuestionSetConfiguration : IEntityTypeConfiguration<QuestionSet>
{

    public void Configure(EntityTypeBuilder<QuestionSet> builder)
    {
        builder.HasKey(q => q.Id);
    }
}
