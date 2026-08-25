using MediatR;

namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public record CreateQuestionCommand(
    string SetId,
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
