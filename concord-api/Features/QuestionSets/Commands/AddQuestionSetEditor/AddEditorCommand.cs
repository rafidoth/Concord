using MediatR;

namespace concord_api.Features.QuestionSets.Commands.AddQuestionSetEditor;

public record AddEditorCommand(
    string SetId,
    string Email
) : IRequest<bool>;