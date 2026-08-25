using MediatR;

namespace concord_api.Features.QuestionSets.Commands.DeleteQuestion;

public record DeleteQuestionCommand(string QuestionId) : IRequest<bool>;
