using MediatR;

namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public class CreateQuestionHandler : IRequestHandler<CreateQuestionCommand, bool>
{
    public Task<bool> Handle(CreateQuestionCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(true);
    }
}
