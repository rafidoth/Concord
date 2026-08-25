using MediatR;

namespace concord_api.Features.QuestionSets.Commands.RemoveEditor;

public class RemoveEditorHandler : IRequestHandler<RemoveEditorCommand, bool>
{
    public Task<bool> Handle(RemoveEditorCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }
}
