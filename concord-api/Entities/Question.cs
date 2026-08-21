using concord_api.Features.QuestionSets.Domain.Enums;
using concord_api.Features.QuestionSets.Domain.Models;

namespace concord_api.Entities;

public class Question
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string SetId { get; set; } = string.Empty;
    public QuestionKind Kind { get; set; }
    public string Prompt { get; set; } = string.Empty;
    public Difficulty Difficulty { get; set; } = Difficulty.Medium;
    public string Explanation { get; set; } = string.Empty;
    public int Position { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public QuestionSpec Spec { get; set; } = null!;
    public QuestionSet QuestionSet { get; set; } = null!;
}