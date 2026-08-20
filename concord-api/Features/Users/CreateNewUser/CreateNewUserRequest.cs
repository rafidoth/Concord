namespace concord_api.Features.Users.CreateNewUser;

public record CreateNewUserRequest(
    string Auth0Id,
    string Email,
    string FirstName,
    string LastName,
    DateTime CreatedAt
);