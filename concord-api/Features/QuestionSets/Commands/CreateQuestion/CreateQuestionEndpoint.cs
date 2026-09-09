using System.Security.Claims;
using concord_api.Extensions;
using concord_api.Features.QuestionSets.Commands.Shared;
using FluentValidation;
using MediatR;

namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public class CreateQuestionEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("api/question-sets/{setId}/questions",
                async (string setId, CreateQuestionRequest request, IValidator<CreateQuestionRequest> validator,
                    IMediator mediator, HttpContext http) =>
                {
                    var validation = await validator.ValidateAsync(request);
                    if (!validation.IsValid)
                        return Results.ValidationProblem(validation.Errors.ToDictionary(
                            e => e.PropertyName, e => new[] { e.ErrorMessage }));

                    var command = CreateCommand(setId, request, http);
                    var response = await mediator.Send(command);
                    return Results.Ok(response);
                })
            .RequireAuthorization()
            .WithTags("Questions");
    }


    private CreateQuestionCommand CreateCommand(string setId, CreateQuestionRequest request, HttpContext http)
    {
        var spec = QuestionSpecFactory.Create(request);
        var kind = QuestionKindMapper.Parse(request.Type);
        var difficulty = DifficultyMapper.Parse(request.Difficulty);
        var userId = http.User.FindFirstValue(ClaimTypes.NameIdentifier);

        var command = new CreateQuestionCommand(
            ParseSetId(setId),
            userId!,
            kind,
            request.QuestionText,
            difficulty,
            request.Explanation,
            spec,
            setId == "new"
        );
        return command;
    }

    private Guid ParseSetId(string setId)
    {
        Guid questionSetId;
        if (setId == "new")
            questionSetId = Guid.NewGuid();
        else if (Guid.TryParse(setId, out var parsedSetId))
            questionSetId = parsedSetId;
        else
            throw new ArgumentException($"Invalid setId: '{setId}'");
        return questionSetId;
    }
}