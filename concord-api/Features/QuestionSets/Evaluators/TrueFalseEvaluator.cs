using concord_api.Features.QuestionSets.Domain.Enums;
using concord_api.Features.QuestionSets.Domain.Models;
using concord_api.Features.QuestionSets.Domain.Models.Questions;
using concord_api.Features.QuestionSets.Domain.Models.Submissions;

namespace concord_api.Features.QuestionSets.Domain.Evaluators;

public class TrueFalseEvaluator : IQuestionEvaluator
{
    public QuestionKind Kind => QuestionKind.TrueFalse;

    public EvaluationResult Evaluate(QuestionSpec spec, Submission submission)
    {
        var tfSpec = (TrueFalseSpec)spec;
        var tfSub = (TrueFalseSubmission)submission;

        bool isCorrect = tfSpec.CorrectAnswer == tfSub.Answer;
        
        return new EvaluationResult
        {
            IsCorrect = isCorrect,
            Score = isCorrect ? 1 : 0,
            MaxScore = 1,
            Status = EvaluationStatus.Evaluated
        };
    }
}
