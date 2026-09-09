using MediatR;

namespace concord_api.Features.QuestionSets.Commands.RemoveQuestionSetEditor;

public class RemoveEditorHandler : IRequestHandler<RemoveEditorCommand, bool>
{
    public Task<bool> Handle(RemoveEditorCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }
}