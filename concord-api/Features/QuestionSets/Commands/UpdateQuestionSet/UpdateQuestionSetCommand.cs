using MediatR;

namespace concord_api.Features.QuestionSets.Commands.UpdateQuestionSet;

public record UpdateQuestionSetCommand(
    string SetId,
    string Id,
    string Title,
    string Visibility
) : IRequest<bool>;
