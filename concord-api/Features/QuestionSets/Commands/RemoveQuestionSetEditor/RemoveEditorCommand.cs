using MediatR;

namespace concord_api.Features.QuestionSets.Commands.RemoveQuestionSetEditor;

public record RemoveEditorCommand(
    string SetId,
    string UserId
) : IRequest<bool>;