using MediatR;

namespace concord_api.Features.QuestionSets.Commands.AddEditor;

public class AddEditorHandler : IRequestHandler<AddEditorCommand, bool>
{
    public Task<bool> Handle(AddEditorCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }
}
