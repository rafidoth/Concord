using concord_api.Features.QuestionSets.Domain.Enums;

namespace concord_api.Features.QuestionSets.Domain.Models;

public class EvaluationResult
{
    public bool IsCorrect { get; set; }
    public decimal Score { get; set; }
    public decimal MaxScore { get; set; }
    public string Feedback { get; set; } = string.Empty;
    public EvaluationStatus Status { get; set; } = EvaluationStatus.Evaluated;
}