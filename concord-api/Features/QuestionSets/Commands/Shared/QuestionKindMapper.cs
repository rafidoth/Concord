using concord_api.Features.QuestionSets.Enums;

namespace concord_api.Features.QuestionSets.Commands.Shared;

public static class QuestionKindMapper
{
    public static QuestionKind Parse(string type)
    {
        return type.ToUpperInvariant() switch
        {
            "MCQ" => QuestionKind.Mcq,
            "TF" => QuestionKind.TrueFalse,
            "FIB" => QuestionKind.FillInBlank,
            "SQ" => QuestionKind.ShortAnswer,
            _ => throw new InvalidOperationException(
                $"Unknown question type '{type}' reached the mapper — validator should have caught this")
        };
    }
}