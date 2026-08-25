using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Commands.DeleteQuestion;

public class DeleteQuestionEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapDelete("api/questions/{questionId}", async (string questionId, IMediator mediator) =>
        {
            await mediator.Send(new DeleteQuestionCommand(questionId));
            return Results.Ok(new { success = true, message = "Question deleted successfully" });
        })
        .RequireAuthorization()
        .WithTags("Questions");
    }
}
