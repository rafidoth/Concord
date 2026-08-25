using MediatR;

namespace concord_api.Features.QuestionSets.Commands.AddEditor;

public record AddEditorCommand(
    string SetId,
    string Email
) : IRequest<bool>;
