using MediatR;

namespace concord_api.Features.QuestionSets.Commands.RemoveEditor;

public record RemoveEditorCommand(
    string SetId,
    string UserId
) : IRequest<bool>;
