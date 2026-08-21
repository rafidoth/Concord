using concord_api.Features.QuestionSets.Domain.Enums;
using concord_api.Features.QuestionSets.Domain.Models;
using concord_api.Features.QuestionSets.Domain.Models.Questions;
using concord_api.Features.QuestionSets.Domain.Models.Submissions;

namespace concord_api.Features.QuestionSets.Domain.Evaluators;

public class McqEvaluator : IQuestionEvaluator
{
    public QuestionKind Kind => QuestionKind.Mcq;

    public EvaluationResult Evaluate(QuestionSpec spec, Submission submission)
    {
        var mcqSpec = (McqSpec)spec;
        var mcqSub = (McqSubmission)submission;

        bool isCorrect = mcqSpec.CorrectChoiceId == mcqSub.ChoiceId;
        
        return new EvaluationResult
        {
            IsCorrect = isCorrect,
            Score = isCorrect ? 1 : 0,
            MaxScore = 1,
            Status = EvaluationStatus.Evaluated
        };
    }
}
