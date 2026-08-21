using concord_api.Features.QuestionSets.Domain.Enums;
using concord_api.Features.QuestionSets.Domain.Models;

namespace concord_api.Entities;

public class Response
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string AttemptId { get; set; } = string.Empty;
    public string QuestionId { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Submission Submission { get; set; } = null!;

    // Evaluation Results
    public bool? IsCorrect { get; set; }
    public decimal? Score { get; set; }
    public decimal? MaxScore { get; set; }
    public string? Feedback { get; set; }
    public EvaluationStatus? Status { get; set; }

    public Attempt Attempt { get; set; } = null!;
    public Question Question { get; set; } = null!;
}