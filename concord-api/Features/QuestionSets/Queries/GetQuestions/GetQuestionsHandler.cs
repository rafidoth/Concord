using concord_api.Features.QuestionSets.Dtos;
using concord_api.Features.QuestionSets.Mock;
using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetQuestions;

public class GetQuestionsHandler : IRequestHandler<GetQuestionsQuery, IEnumerable<QuestionDto>>
{
    public Task<IEnumerable<QuestionDto>> Handle(GetQuestionsQuery request, CancellationToken cancellationToken)
    {
        var questions = QuestionSetsMockData.Questions
            .OrderBy(q => q.Position)
            .ToList();
        return Task.FromResult<IEnumerable<QuestionDto>>(questions);
    }
}
