using concord_api.Features.QuestionSets.Dtos;
using concord_api.Features.QuestionSets.Mock;
using MediatR;

namespace concord_api.Features.QuestionSets.Queries.GetQuestionSets;

public class GetQuestionSetsHandler : IRequestHandler<GetQuestionSetsQuery, QuestionSetsPaginatedResponse>
{
    private static readonly string[] VisibilityOrder = ["Public", "Private", "Unlisted"];

    public Task<QuestionSetsPaginatedResponse> Handle(GetQuestionSetsQuery request, CancellationToken cancellationToken)
    {
        var search = (request.Search ?? "").Trim().ToLower();

        var filtered = QuestionSetsMockData.QuestionSets.Where(qs =>
        {
            var fullName = $"{qs.Author.FirstName} {qs.Author.LastName}";
            var matchesSearch = search.Length == 0
                || qs.Title.ToLower().Contains(search)
                || fullName.ToLower().Contains(search);
            var matchesVisibility = request.Visibility == "All" || qs.Visibility == request.Visibility;
            return matchesSearch && matchesVisibility;
        }).ToList();

        Comparison<QuestionSetListItemDto> comparison = request.SortBy switch
        {
            "author" => (a, b) => string.Compare(
                $"{a.Author.FirstName} {a.Author.LastName}",
                $"{b.Author.FirstName} {b.Author.LastName}",
                StringComparison.OrdinalIgnoreCase),
            "visibility" => (a, b) => Array.IndexOf(VisibilityOrder, a.Visibility)
                .CompareTo(Array.IndexOf(VisibilityOrder, b.Visibility)),
            "lastModified" => (a, b) => DateTime.Parse(a.LastModified).CompareTo(DateTime.Parse(b.LastModified)),
            _ => (a, b) => string.Compare(a.Title, b.Title, StringComparison.OrdinalIgnoreCase),
        };

        filtered.Sort(comparison);
        if (request.SortDirection == "desc")
            filtered.Reverse();

        var start = (request.Page - 1) * request.PageSize;
        var items = filtered.Skip(start).Take(request.PageSize).ToList();

        var response = new QuestionSetsPaginatedResponse(
            Items: items,
            TotalItemsCount: filtered.Count,
            CurentPageNumber: request.Page,
            PageSize: request.PageSize,
            TotalPagesCount: Math.Max(1, (int)Math.Ceiling(filtered.Count / (double)request.PageSize))
        );

        return Task.FromResult(response);
    }
}
