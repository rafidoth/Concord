using concord_api.Data;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace concord_api.Features.QuestionSets.Queries.GetQuestions;

public class GetQuestionsHandler(ConcordDbContext dbContext)
    : IRequestHandler<GetQuestionsQuery, GetQuestionsResponse>
{
    public async Task<GetQuestionsResponse> Handle(GetQuestionsQuery request,
        CancellationToken cancellationToken)
    {
        var questions = await dbContext.Questions
            .AsNoTracking()
            .Where(question => question.SetId == request.SetId)
            .OrderBy(question => question.Position)
            .ToListAsync(cancellationToken);

        return new GetQuestionsResponse(
            request.SetId,
            questions.Select(QuestionItemMapper.ToDto).ToList()
        );
    }
}