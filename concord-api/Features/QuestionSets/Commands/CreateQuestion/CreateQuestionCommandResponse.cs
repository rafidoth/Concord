namespace concord_api.Features.QuestionSets.Commands.CreateQuestion;

public record CreateQuestionCommandResponse(
    bool Success,
    string Message,
    Guid QuestionSetId,
    Guid QuestionId
);