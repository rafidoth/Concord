namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public record CreateQuestionRequest(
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
