using concord_api.Features.QuestionSets.Dtos;
using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetQuestionSets;

public record GetQuestionSetsQuery(
    int Page,
    int PageSize,
    string? Search,
    string Visibility,
    string SortBy,
    string SortDirection
) : IRequest<QuestionSetsPaginatedResponse>;
