using System.Text.Json.Serialization;

namespace concord_api.Features.QuestionSets.Dtos;

[JsonPolymorphic(TypeDiscriminatorPropertyName = "type")]
[JsonDerivedType(typeof(McqQuestionDto), "MCQ")]
[JsonDerivedType(typeof(FibQuestionDto), "FIB")]
[JsonDerivedType(typeof(TfQuestionDto), "TF")]
[JsonDerivedType(typeof(SqQuestionDto), "SQ")]
public abstract record QuestionDto(
    string Id,
    int Position,
    string QuestionText,
    string Difficulty
);

public record McqQuestionDto(
    string Id,
    int Position,
    string QuestionText,
    string Difficulty,
    List<string> Choices,
    int CorrectOptionIndices
) : QuestionDto(Id, Position, QuestionText, Difficulty);

public record FibQuestionDto(
    string Id,
    int Position,
    string QuestionText,
    string Difficulty,
    int BlankSpaceIndices,
    List<string> CorrectAnswers
) : QuestionDto(Id, Position, QuestionText, Difficulty);

public record TfQuestionDto(
    string Id,
    int Position,
    string QuestionText,
    string Difficulty,
    bool CorrectAnswer
) : QuestionDto(Id, Position, QuestionText, Difficulty);

public record SqQuestionDto(
    string Id,
    int Position,
    string QuestionText,
    string Difficulty,
    string? SampleAnswer,
    int? MaxWords
) : QuestionDto(Id, Position, QuestionText, Difficulty);
