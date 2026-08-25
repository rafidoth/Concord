using System.Text.Json.Serialization;

namespace concord_api.Features.QuestionSets.Dtos;

public record EditorDto(
    string Id,
    [property: JsonPropertyName("FirstName")] string FirstName,
    [property: JsonPropertyName("LastName")] string LastName,
    [property: JsonPropertyName("Email")] string Email,
    [property: JsonPropertyName("AvatarUrl")] string AvatarUrl
);
