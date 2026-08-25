using concord_api.Features.QuestionSets.Dtos;
using concord_api.Features.QuestionSets.Mock;
using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetQuestionSet;

public class GetQuestionSetHandler : IRequestHandler<GetQuestionSetQuery, QuestionSetListItemDto?>
{
    public Task<QuestionSetListItemDto?> Handle(GetQuestionSetQuery request, CancellationToken cancellationToken)
    {
        var questionSet = QuestionSetsMockData.QuestionSets.FirstOrDefault(qs => qs.Id == request.SetId);
        return Task.FromResult(questionSet);
    }
}
