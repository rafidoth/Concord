using concord_api.Data;
using concord_api.Entities;
using concord_api.Enums;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace concord_api.Features.Users.SyncUser;

public class SyncUserHandler(ApplicationDbContext dbContext) : IRequestHandler<SyncUserCommand, bool>
{
    public async Task<bool> Handle(SyncUserCommand request, CancellationToken cancellationToken)
    {
        var existingUser = await dbContext.Users.FirstOrDefaultAsync(u => u.Id == request.UserId, cancellationToken);
        if (existingUser != null)
            return true;

        var user = new User
        {
            Id = request.UserId,
            Email = request.Email,
            FirstName = request.FirstName,
            LastName = request.LastName,
            CreatedAt = DateTime.UtcNow
        };

        dbContext.Users.Add(user);
        var saved = await dbContext.SaveChangesAsync(cancellationToken);
        
        return saved > 0;
    }
}
