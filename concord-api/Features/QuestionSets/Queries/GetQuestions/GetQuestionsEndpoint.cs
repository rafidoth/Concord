using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Queries.GetQuestions;

public class GetQuestionsEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("api/question-sets/{setId}/questions", async (string setId, IMediator mediator) =>
        {
            if (!Guid.TryParse(setId, out var parsedSetId))
            {
                return Results.Ok(Array.Empty<QuestionItemDto>());
            }

            var result = await mediator.Send(new GetQuestionsQuery(parsedSetId));
            return Results.Ok(result);
        })
        .RequireAuthorization()
        .WithTags("Questions");
    }
}
