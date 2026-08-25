using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Commands.RemoveEditor;

public class RemoveEditorEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapDelete("api/question-sets/{setId}/editors/{userId}", async (string setId, string userId, IMediator mediator) =>
        {
            await mediator.Send(new RemoveEditorCommand(setId, userId));
            return Results.Ok(new { success = true, message = "Editor removed successfully" });
        })
        .RequireAuthorization()
        .WithTags("SetEditors");
    }
}
