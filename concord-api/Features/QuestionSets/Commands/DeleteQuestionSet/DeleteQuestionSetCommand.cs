using MediatR;

namespace concord_api.Features.QuestionSets.Commands.DeleteQuestionSet;

public record DeleteQuestionSetCommand(string SetId) : IRequest<bool>;
