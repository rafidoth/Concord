using concord_api.Features.QuestionSets.Domain.Enums;
using concord_api.Features.QuestionSets.Domain.Models;



namespace concord_api.Features.QuestionSets.Domain.Evaluators;

public interface IQuestionEvaluator
{
    QuestionKind Kind { get; }
    EvaluationResult Evaluate(QuestionSpec spec, Submission submission);
}
