using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Commands.UpdateQuestionSet;

public class UpdateQuestionSetEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPut("api/question-sets/{setId}", async (string setId, UpdateQuestionSetRequest request, IMediator mediator) =>
        {
            var command = new UpdateQuestionSetCommand(
                SetId: setId,
                Id: request.Id,
                Title: request.Title,
                Visibility: request.Visibility
            );

            await mediator.Send(command);
            return Results.Ok(new { success = true, message = "Question set updated successfully" });
        })
        .RequireAuthorization()
        .WithTags("QuestionSets");
    }
}
