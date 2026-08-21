using System.Text.Json.Serialization;

namespace concord_api.Features.QuestionSets.Domain.Models;

[JsonPolymorphic(TypeDiscriminatorPropertyName = "type")]
[JsonDerivedType(typeof(McqSpec), "mcq")]
[JsonDerivedType(typeof(TrueFalseSpec), "tf")]
[JsonDerivedType(typeof(FillInBlankSpec), "fib")]
[JsonDerivedType(typeof(ShortAnswerSpec), "sa")]
public abstract class QuestionSpec
{
}

public class McqSpec : QuestionSpec
{
    public List<Choice> Choices { get; set; } = new();
    public string CorrectChoiceId { get; set; } = string.Empty;
}

public class Choice
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Text { get; set; } = string.Empty;
}

public class TrueFalseSpec : QuestionSpec
{
    public bool CorrectAnswer { get; set; }
}

public class FillInBlankSpec : QuestionSpec
{
    public List<string> AcceptedAnswers { get; set; } = new();
    public bool CaseSensitive { get; set; }
}

public class ShortAnswerSpec : QuestionSpec
{
    public string ModelAnswer { get; set; } = string.Empty;
}