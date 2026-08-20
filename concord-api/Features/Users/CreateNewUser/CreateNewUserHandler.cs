using concord_api.Data;
using concord_api.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace concord_api.Features.Users.CreateNewUser;

public class CreateNewUserHandler(ApplicationDbContext dbContext) : IRequestHandler<CreateNewUserCommand, bool>
{
    public async Task<bool> Handle(CreateNewUserCommand command, CancellationToken cancellationToken)
    {
        var existingUser = await dbContext.Users.FirstOrDefaultAsync(u => u.Id == command.UserId, cancellationToken);
        if (existingUser != null) return true;

        var user = new User
        {
            Id = command.UserId,
            Email = command.Email,
            FirstName = command.FirstName,
            LastName = command.LastName,
            CreatedAt = command.CreatedAt
        };

        dbContext.Users.Add(user);
        var saved = await dbContext.SaveChangesAsync(cancellationToken);

        return saved > 0;
    }
}