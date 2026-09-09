using concord_api.Features.QuestionSets.Commands.Shared;

namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public record CreateQuestionRequest(
    string Type,
    string QuestionText,
    string Difficulty,
    string Explanation,
    QuestionFields Fields
);