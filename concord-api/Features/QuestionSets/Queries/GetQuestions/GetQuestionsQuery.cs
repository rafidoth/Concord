using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetQuestions;

public record GetQuestionsQuery(Guid SetId) : IRequest<GetQuestionsResponse>;