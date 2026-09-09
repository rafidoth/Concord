using System.Text.Json.Serialization;

namespace concord_api.Features.QuestionSets.Models;

[JsonPolymorphic(TypeDiscriminatorPropertyName = "type")]
[JsonDerivedType(typeof(McqSpec), "MCQ")]
[JsonDerivedType(typeof(TrueFalseSpec), "TF")]
[JsonDerivedType(typeof(FillInBlankSpec), "FIB")]
[JsonDerivedType(typeof(ShortAnswerSpec), "SQ")]
public abstract class QuestionSpec
{
}

public class McqSpec : QuestionSpec
{
    public List<Choice> Choices { get; set; } = [];
    public Guid CorrectChoiceId { get; set; }
}

public class Choice
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Text { get; set; } = string.Empty;
}

public class TrueFalseSpec : QuestionSpec
{
    public bool CorrectAnswer { get; set; }
}

public class FillInBlankSpec : QuestionSpec
{
    public List<string> AcceptedAnswers { get; set; } = [];
    public bool CaseSensitive { get; set; }
    public int BlankSpaceIndices { get; set; }
}

public class ShortAnswerSpec : QuestionSpec
{
    public string ModelAnswer { get; set; } = string.Empty;
    public int MaxWordLimit { get; set; }
}