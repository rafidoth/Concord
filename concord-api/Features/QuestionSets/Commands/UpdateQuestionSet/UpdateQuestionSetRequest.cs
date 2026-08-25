namespace concord_api.Features.QuestionSets.Commands.UpdateQuestionSet;

public record UpdateQuestionSetRequest(
    string Id,
    string Title,
    string Visibility
);
