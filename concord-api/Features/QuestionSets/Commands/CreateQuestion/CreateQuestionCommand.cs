using concord_api.Features.QuestionSets.Enums;
using concord_api.Features.QuestionSets.Models;
using MediatR;

namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public record CreateQuestionCommand(
    Guid SetId,
    string UserId,
    QuestionKind QuestionKind,
    string QuestionText,
    Difficulty Difficulty,
    string Explanation,
    QuestionSpec Spec,
    bool NewQuestionSetNeeded
) : IRequest<CreateQuestionCommandResponse>;