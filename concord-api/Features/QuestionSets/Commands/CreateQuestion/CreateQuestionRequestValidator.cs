using FluentValidation;

namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public class CreateQuestionRequestValidator : AbstractValidator<CreateQuestionRequest>
{
    private static readonly string[] ValidTypes = ["MCQ", "TF", "FIB", "SQ"];
    private static readonly string[] ValidDifficulties = ["Hard", "Medium", "Easy"];


    public CreateQuestionRequestValidator()
    {
        RuleFor(x => x.QuestionText).NotEmpty().WithMessage("Question text required");
        RuleFor(x => x.Type)
            .Cascade(CascadeMode.Stop)
            .NotEmpty()
            .Must(t => ValidTypes.Contains(t.ToUpperInvariant()))
            .WithMessage($"Type must be one of: {string.Join(", ", ValidTypes)}");

        RuleFor(x => x.Difficulty)
            .Cascade(CascadeMode.Stop)
            .NotEmpty()
            .Must(d => ValidDifficulties.Contains(d))
            .WithMessage($"Difficulty must be one of: {string.Join(", ", ValidDifficulties)}");

        When(x => x.Type.ToUpperInvariant() == "MCQ", () =>
        {
            RuleFor(x => x.Fields.McqChoices)
                .NotNull().WithMessage("Choices required for MCQ")
                .Must(c => c!.Count > 1).WithMessage("At least two choices required")
                .When(x => x.Fields.McqChoices is not null);

            RuleFor(x => x.Fields.McqCorrectChoiceIndices)
                .NotNull()
                .WithMessage("Correct Option Index required for MCQ");
        });

        When(x => x.Type.ToUpperInvariant() == "TF", () =>
        {
            RuleFor(x => x.Fields.TfCorrectAnswer)
                .NotNull()
                .WithMessage("Correct answer required for True/False question");
        });

        When(x => x.Type.ToUpperInvariant() == "FIB", () =>
        {
            RuleFor(x => x.Fields.FibCorrectAnswers)
                .NotNull().Must(a => a!.Count > 0)
                .WithMessage("At least one accepted answer required for FIB");
        });
    }
}