using MediatR;

namespace concord_api.Features.QuestionSets.Commands.DeleteQuestionSet;

public class DeleteQuestionSetHandler : IRequestHandler<DeleteQuestionSetCommand, bool>
{
    public Task<bool> Handle(DeleteQuestionSetCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }
}
