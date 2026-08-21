namespace concord_api.Features.Users.SyncUser;

public record SyncUserRequest(
    string Email,
    string FirstName,
    string LastName,
    string AvatarUrl
);
