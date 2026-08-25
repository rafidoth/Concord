using MediatR;

namespace concord_api.Features.QuestionSets.Commands.UpdateQuestionSet;

public class UpdateQuestionSetHandler : IRequestHandler<UpdateQuestionSetCommand, bool>
{
    public Task<bool> Handle(UpdateQuestionSetCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }
}
