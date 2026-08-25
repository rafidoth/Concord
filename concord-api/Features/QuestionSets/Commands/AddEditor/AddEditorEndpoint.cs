using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Commands.AddEditor;

public class AddEditorEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("api/question-sets/{setId}/editors", async (string setId, AddEditorRequest request, IMediator mediator) =>
        {
            await mediator.Send(new AddEditorCommand(setId, request.Email));
            return Results.Ok(new { success = true, message = "Editor added successfully" });
        })
        .RequireAuthorization()
        .WithTags("SetEditors");
    }
}
