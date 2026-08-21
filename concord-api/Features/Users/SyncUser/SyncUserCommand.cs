using MediatR;

namespace concord_api.Features.Users.SyncUser;

public record SyncUserCommand(
    string UserId,
    string Email,
    string FirstName,
    string LastName,
    string AvatarUrl
) : IRequest<bool>;
