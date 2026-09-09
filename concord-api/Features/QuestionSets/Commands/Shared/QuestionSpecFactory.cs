using concord_api.Features.QuestionSets.Commands.CreateQuestion;
using concord_api.Features.QuestionSets.Models;

namespace concord_api.Features.QuestionSets.Commands.Shared;

public static class QuestionSpecFactory
{
    private const int SQ_MAX_WORD_LIMIT = 500;

    public static QuestionSpec Create(CreateQuestionRequest r)
    {
        return r.Type.ToUpperInvariant() switch
        {
            "MCQ" => CreateMcqSpec(r),
            "TF" => new TrueFalseSpec
            {
                CorrectAnswer = r.Fields.TfCorrectAnswer!.Value
            },
            "FIB" => new FillInBlankSpec
            {
                AcceptedAnswers = r.Fields.FibCorrectAnswers!,
                BlankSpaceIndices = r.Fields.FibBlankSpaceIndices!.Value,
                CaseSensitive = r.Fields.FibCaseSensitive!.Value
            },
            "SQ" => new ShortAnswerSpec
            {
                ModelAnswer = r.Fields.SqModelAnswer!,
                MaxWordLimit = ResolveSqMaxWordLimit(r.Fields.SqMaxWordLimit)
            },
            _ => throw new ArgumentException($"Unknown question type '{r.Type}'")
        };
    }

    private static McqSpec CreateMcqSpec(CreateQuestionRequest r)
    {
        var choices = r.Fields.McqChoices!.Select(mcqChoiceText => new Choice
        {
            Id = Guid.NewGuid(),
            Text = mcqChoiceText
        }).ToList();

        return new McqSpec
        {
            Choices = choices,
            CorrectChoiceId = choices[r.Fields.McqCorrectChoiceIndices!.Value].Id
        };
    }

    private static int ResolveSqMaxWordLimit(int? maxWordLimit)
    {
        if (maxWordLimit == null) return SQ_MAX_WORD_LIMIT;
        var clamped = Math.Min(SQ_MAX_WORD_LIMIT, maxWordLimit.Value);
        return clamped;
    }
}