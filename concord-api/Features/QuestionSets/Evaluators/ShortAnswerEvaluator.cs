using concord_api.Features.QuestionSets.Domain.Evaluators;
using concord_api.Features.QuestionSets.Enums;
using concord_api.Features.QuestionSets.Models;

namespace concord_api.Features.QuestionSets.Evaluators;

public class ShortAnswerEvaluator : IQuestionEvaluator
{
    public QuestionKind Kind => QuestionKind.ShortAnswer;

    public EvaluationResult Evaluate(QuestionSpec spec, Submission submission)
    {
        var saSpec = (ShortAnswerSpec)spec;
        var saSub = (ShortAnswerSubmission)submission;

        // Basic MVP exact match
        var isCorrect = string.Equals(saSpec.ModelAnswer.Trim(), saSub.Answer.Trim(),
            StringComparison.OrdinalIgnoreCase);

        return new EvaluationResult
        {
            IsCorrect = isCorrect,
            Score = isCorrect ? 1 : 0,
            MaxScore = 1,
            Status = EvaluationStatus.Evaluated
        };
    }
}