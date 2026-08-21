using concord_api.Features.QuestionSets.Domain.Enums;
using concord_api.Features.QuestionSets.Domain.Models;
using concord_api.Features.QuestionSets.Domain.Models.Questions;
using concord_api.Features.QuestionSets.Domain.Models.Submissions;

namespace concord_api.Features.QuestionSets.Domain.Evaluators;

public class FillInBlankEvaluator : IQuestionEvaluator
{
    public QuestionKind Kind => QuestionKind.FillInBlank;

    public EvaluationResult Evaluate(QuestionSpec spec, Submission submission)
    {
        var fibSpec = (FillInBlankSpec)spec;
        var fibSub = (FillInBlankSubmission)submission;

        var normalizedAnswer = fibSub.Answer.Trim();
        var isCorrect = false;

        foreach (var accepted in fibSpec.AcceptedAnswers)
        {
            if (fibSpec.CaseSensitive)
            {
                if (accepted.Trim() == normalizedAnswer)
                {
                    isCorrect = true;
                    break;
                }
            }
            else
            {
                if (string.Equals(accepted.Trim(), normalizedAnswer, StringComparison.OrdinalIgnoreCase))
                {
                    isCorrect = true;
                    break;
                }
            }
        }
        
        return new EvaluationResult
        {
            IsCorrect = isCorrect,
            Score = isCorrect ? 1 : 0,
            MaxScore = 1,
            Status = EvaluationStatus.Evaluated
        };
    }
}
