using concord_api.Features.QuestionSets.Dtos;
using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetQuestionSet;

public record GetQuestionSetQuery(string SetId) : IRequest<QuestionSetListItemDto?>;
