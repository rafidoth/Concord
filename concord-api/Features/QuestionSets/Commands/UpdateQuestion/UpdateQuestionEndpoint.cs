using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Commands.UpdateQuestion;

public class UpdateQuestionEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPut("api/questions/{questionId}", async (string questionId, UpdateQuestionRequest request, IMediator mediator) =>
        {
            var command = new UpdateQuestionCommand(
                QuestionId: questionId,
                Id: request.Id,
                Position: request.Position,
                Type: request.Type,
                QuestionText: request.QuestionText,
                Difficulty: request.Difficulty,
                Choices: request.Choices,
                CorrectOptionIndices: request.CorrectOptionIndices,
                BlankSpaceIndices: request.BlankSpaceIndices,
                CorrectAnswers: request.CorrectAnswers,
                CorrectAnswer: request.CorrectAnswer,
                SampleAnswer: request.SampleAnswer,
                MaxWords: request.MaxWords
            );

            await mediator.Send(command);
            return Results.Ok(new { success = true, message = "Question updated successfully" });
        })
        .RequireAuthorization()
        .WithTags("Questions");
    }
}
