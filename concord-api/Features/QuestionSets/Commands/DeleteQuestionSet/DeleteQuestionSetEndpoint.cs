using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Commands.DeleteQuestionSet;

public class DeleteQuestionSetEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapDelete("api/question-sets/{setId}", async (string setId, IMediator mediator) =>
        {
            await mediator.Send(new DeleteQuestionSetCommand(setId));
            return Results.Ok(new { success = true, message = "Question set deleted successfully" });
        })
        .RequireAuthorization()
        .WithTags("QuestionSets");
    }
}
