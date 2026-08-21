using System.Text.Json.Serialization;

namespace concord_api.Features.QuestionSets.Domain.Models;

[JsonPolymorphic(TypeDiscriminatorPropertyName = "type")]
[JsonDerivedType(typeof(McqSubmission), "mcq")]
[JsonDerivedType(typeof(TrueFalseSubmission), "tf")]
[JsonDerivedType(typeof(FillInBlankSubmission), "fib")]
[JsonDerivedType(typeof(ShortAnswerSubmission), "sa")]
public abstract class Submission
{
}

public class McqSubmission : Submission
{
    public string ChoiceId { get; set; } = string.Empty;
}

public class TrueFalseSubmission : Submission
{
    public bool Answer { get; set; }
}

public class FillInBlankSubmission : Submission
{
    public string Answer { get; set; } = string.Empty;
}

public class ShortAnswerSubmission : Submission
{
    public string Answer { get; set; } = string.Empty;
}