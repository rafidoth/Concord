using concord_api.Features.QuestionSets.Domain.Evaluators;
using concord_api.Features.QuestionSets.Enums;
using concord_api.Features.QuestionSets.Models;

namespace concord_api.Features.QuestionSets.Evaluators;

public class TrueFalseEvaluator : IQuestionEvaluator
{
    public QuestionKind Kind => QuestionKind.TrueFalse;

    public EvaluationResult Evaluate(QuestionSpec spec, Submission submission)
    {
        var tfSpec = (TrueFalseSpec)spec;
        var tfSub = (TrueFalseSubmission)submission;

        var isCorrect = tfSpec.CorrectAnswer == tfSub.Answer;

        return new EvaluationResult
        {
            IsCorrect = isCorrect,
            Score = isCorrect ? 1 : 0,
            MaxScore = 1,
            Status = EvaluationStatus.Evaluated
        };
    }
}