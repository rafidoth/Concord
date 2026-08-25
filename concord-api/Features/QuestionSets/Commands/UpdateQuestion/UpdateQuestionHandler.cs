using MediatR;

namespace concord_api.Features.QuestionSets.Commands.UpdateQuestion;

public class UpdateQuestionHandler : IRequestHandler<UpdateQuestionCommand, bool>
{
    public Task<bool> Handle(UpdateQuestionCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }
}
