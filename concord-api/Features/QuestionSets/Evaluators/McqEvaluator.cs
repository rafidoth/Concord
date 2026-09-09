using concord_api.Features.QuestionSets.Domain.Evaluators;
using concord_api.Features.QuestionSets.Enums;
using concord_api.Features.QuestionSets.Models;

namespace concord_api.Features.QuestionSets.Evaluators;

public class McqEvaluator : IQuestionEvaluator
{
    public QuestionKind Kind => QuestionKind.Mcq;

    public EvaluationResult Evaluate(QuestionSpec spec, Submission submission)
    {
        var mcqSpec = (McqSpec)spec;
        var mcqSub = (McqSubmission)submission;

        var isCorrect = mcqSpec.CorrectChoiceId == mcqSub.ChoiceId;

        return new EvaluationResult
        {
            IsCorrect = isCorrect,
            Score = isCorrect ? 1 : 0,
            MaxScore = 1,
            Status = EvaluationStatus.Evaluated
        };
    }
}