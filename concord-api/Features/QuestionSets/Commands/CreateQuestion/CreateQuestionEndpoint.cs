using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public class CreateQuestionEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("api/question-sets/{setId}/questions", async (string setId, CreateQuestionRequest request, IMediator mediator) =>
        {
            var command = new CreateQuestionCommand(
                SetId: setId,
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
            return Results.Ok(new { success = true, message = "Question created successfully" });
        })
        .RequireAuthorization()
        .WithTags("Questions");
    }
}
