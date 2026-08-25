using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Queries.GetQuestionSets;

public class GetQuestionSetsEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("api/question-sets", async (
            IMediator mediator,
            int page = 1,
            int pageSize = 10,
            string? search = null,
            string visibility = "All",
            string sortBy = "title",
            string sortDirection = "asc") =>
        {
            var query = new GetQuestionSetsQuery(page, pageSize, search, visibility, sortBy, sortDirection);
            var result = await mediator.Send(query);
            return Results.Ok(result);
        })
        .RequireAuthorization()
        .WithTags("QuestionSets");
    }
}
