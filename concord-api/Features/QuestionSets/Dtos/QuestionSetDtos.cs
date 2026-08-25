using System.Text.Json.Serialization;

namespace concord_api.Features.QuestionSets.Dtos;

public record AuthorDto(
    [property: JsonPropertyName("FirstName")] string FirstName,
    [property: JsonPropertyName("LastName")] string LastName,
    [property: JsonPropertyName("AvatarUrl")] string AvatarUrl
);

public record QuestionSetListItemDto(
    string Id,
    string Title,
    AuthorDto Author,
    string Visibility,
    string LastModified
);

public record QuestionSetsPaginatedResponse(
    IEnumerable<QuestionSetListItemDto> Items,
    int TotalItemsCount,
    int CurentPageNumber,
    int PageSize,
    int TotalPagesCount
);
