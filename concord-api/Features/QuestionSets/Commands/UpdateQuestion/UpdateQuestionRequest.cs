namespace concord_api.Features.QuestionSets.Commands.UpdateQuestion;

public record UpdateQuestionRequest(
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
);
