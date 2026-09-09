using System.Text.Json.Serialization;
using concord_api.Entities;
using concord_api.Features.QuestionSets.Models;

namespace concord_api.Features.QuestionSets.Queries.GetQuestions;

public record GetQuestionsResponse(
    Guid QuestionSetId,
    List<QuestionItemDto> Questions
);

[JsonPolymorphic(TypeDiscriminatorPropertyName = "type")]
[JsonDerivedType(typeof(McqQuestionItemDto), "MCQ")]
[JsonDerivedType(typeof(TfQuestionItemDto), "TF")]
[JsonDerivedType(typeof(FibQuestionItemDto), "FIB")]
[JsonDerivedType(typeof(SqQuestionItemDto), "SQ")]
public abstract record QuestionItemDto
{
    public required Guid Id { get; init; }
    public required int Position { get; init; }
    public required string QuestionText { get; init; }
    public required string Difficulty { get; init; }
}

public record ChoiceItemDto(Guid Id, string Text);

public record McqQuestionItemDto : QuestionItemDto
{
    public required List<ChoiceItemDto> Choices { get; init; }
}

public record TfQuestionItemDto : QuestionItemDto;

public record FibQuestionItemDto : QuestionItemDto
{
    public required int BlankSpaceIndices { get; init; }
    public required bool CaseSensitive { get; init; }
}

public record SqQuestionItemDto : QuestionItemDto
{
    public required int MaxWords { get; init; }
}

public static class QuestionItemMapper
{
    public static QuestionItemDto ToDto(Question question)
    {
        var id = question.Id;
        var difficulty = question.Difficulty.ToString();

        return question.Spec switch
        {
            McqSpec mcq => new McqQuestionItemDto
            {
                Id = id,
                Position = question.Position,
                QuestionText = question.QuestionText,
                Difficulty = difficulty,
                Choices = mcq.Choices.Select(c => new ChoiceItemDto(c.Id, c.Text)).ToList()
            },

            TrueFalseSpec => new TfQuestionItemDto
            {
                Id = id,
                Position = question.Position,
                QuestionText = question.QuestionText,
                Difficulty = difficulty
            },

            FillInBlankSpec fib => new FibQuestionItemDto
            {
                Id = id,
                Position = question.Position,
                QuestionText = question.QuestionText,
                Difficulty = difficulty,
                BlankSpaceIndices = fib.BlankSpaceIndices,
                CaseSensitive = fib.CaseSensitive
            },

            ShortAnswerSpec sq => new SqQuestionItemDto
            {
                Id = id,
                Position = question.Position,
                QuestionText = question.QuestionText,
                Difficulty = difficulty,
                MaxWords = sq.MaxWordLimit
            },

            _ => throw new InvalidOperationException(
                $"Unknown question spec type '{question.Spec.GetType().Name}'")
        };
    }
}