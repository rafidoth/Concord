namespace concord_api.Features.QuestionSets.Commands.Shared;

public record QuestionFields(
    List<string>? McqChoices,
    int? McqCorrectChoiceIndices,
    bool? TfCorrectAnswer,
    List<string>? FibCorrectAnswers,
    bool? FibCaseSensitive,
    int? FibBlankSpaceIndices,
    string? SqModelAnswer,
    int? SqMaxWordLimit
);