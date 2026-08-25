using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Queries.GetEditors;

public class GetEditorsEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("api/question-sets/{setId}/editors", async (string setId, IMediator mediator) =>
        {
            var result = await mediator.Send(new GetEditorsQuery(setId));
            return Results.Ok(result);
        })
        .RequireAuthorization()
        .WithTags("SetEditors");
    }
}
