using concord_api.Features.QuestionSets.Domain.Enums;
using concord_api.Features.QuestionSets.Domain.Models;
using concord_api.Features.QuestionSets.Domain.Models.Questions;
using concord_api.Features.QuestionSets.Domain.Models.Submissions;

namespace concord_api.Features.QuestionSets.Domain.Evaluators;

public class ShortAnswerEvaluator : IQuestionEvaluator
{
    public QuestionKind Kind => QuestionKind.ShortAnswer;

    public EvaluationResult Evaluate(QuestionSpec spec, Submission submission)
    {
        var saSpec = (ShortAnswerSpec)spec;
        var saSub = (ShortAnswerSubmission)submission;

        // Basic MVP exact match
        bool isCorrect = string.Equals(saSpec.ModelAnswer.Trim(), saSub.Answer.Trim(), StringComparison.OrdinalIgnoreCase);
        
        return new EvaluationResult
        {
            IsCorrect = isCorrect,
            Score = isCorrect ? 1 : 0,
            MaxScore = 1,
            Status = EvaluationStatus.Evaluated
        };
    }
}
