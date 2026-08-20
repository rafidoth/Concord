using MediatR;

namespace concord_api.Features.Users.CreateNewUser;

public record CreateNewUserCommand(
    string UserId,
    string Email,
    string FirstName,
    string LastName,
    DateTime CreatedAt
) : IRequest<bool>;