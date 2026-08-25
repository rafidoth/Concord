using MediatR;

namespace concord_api.Features.QuestionSets.Commands.DeleteQuestion;

public class DeleteQuestionHandler : IRequestHandler<DeleteQuestionCommand, bool>
{
    public Task<bool> Handle(DeleteQuestionCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }
}
