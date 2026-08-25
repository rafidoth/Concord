using concord_api.Features.QuestionSets.Dtos;
using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetQuestions;

public record GetQuestionsQuery(string SetId) : IRequest<IEnumerable<QuestionDto>>;
