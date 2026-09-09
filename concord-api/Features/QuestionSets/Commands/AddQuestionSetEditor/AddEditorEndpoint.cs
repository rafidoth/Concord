using concord_api.Extensions;
using MediatR;

namespace concord_api.Features.QuestionSets.Commands.AddQuestionSetEditor;

public class AddEditorEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("api/question-sets/{setId}/editors",
                async (string setId, AddEditorRequest request, IMediator mediator) =>
                {
                    await mediator.Send(new AddEditorCommand(setId, request.Email));
                    return Results.Ok(new { success = true, message = "Editor added successfully" });
                })
            .RequireAuthorization()
            .WithTags("SetEditors");
    }
}