using concord_api.Features.QuestionSets.Domain.Enums;
using concord_api.Features.QuestionSets.Domain.Models;
using concord_api.Features.QuestionSets.Domain.Models.Questions;
using concord_api.Features.QuestionSets.Domain.Models.Submissions;

namespace concord_api.Features.QuestionSets.Domain.Evaluators;

public interface IQuestionEvaluator
{
    QuestionKind Kind { get; }
    EvaluationResult Evaluate(QuestionSpec spec, Submission submission);
}
