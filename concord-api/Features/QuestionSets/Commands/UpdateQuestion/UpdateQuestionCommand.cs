using MediatR;

namespace concord_api.Features.QuestionSets.Commands.UpdateQuestion;

public record UpdateQuestionCommand(
    string QuestionId,
    string Id,
    int Position,
    string Type,
    string QuestionText,
    string Difficulty,
    List<string>? Choices,
    int? CorrectOptionIndices,
    int? BlankSpaceIndices,
    List<string>? CorrectAnswers,
    bool? CorrectAnswer,
    string? SampleAnswer,
    int? MaxWords
) : IRequest<bool>;
