using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Queries.GetQuestionSet;

public class GetQuestionSetEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("api/question-sets/{setId}", async (string setId, IMediator mediator) =>
        {
            var result = await mediator.Send(new GetQuestionSetQuery(setId));
            return result is null
                ? Results.NotFound(new { message = "Question set not found" })
                : Results.Ok(result);
        })
        .RequireAuthorization()
        .WithTags("QuestionSets");
    }
}
