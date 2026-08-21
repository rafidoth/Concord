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
        {
            // Update AvatarUrl if it changes, or other properties as needed
            bool modified = false;
            if (existingUser.AvatarUrl != request.AvatarUrl)
            {
                existingUser.AvatarUrl = request.AvatarUrl;
                modified = true;
            }
            if (existingUser.FirstName != request.FirstName)
            {
                existingUser.FirstName = request.FirstName;
                modified = true;
            }
            if (existingUser.LastName != request.LastName)
            {
                existingUser.LastName = request.LastName;
                modified = true;
            }

            if (modified)
            {
                await dbContext.SaveChangesAsync(cancellationToken);
            }
            
            return true;
        }

        var user = new User
        {
            Id = request.UserId,
            Email = request.Email,
            FirstName = request.FirstName,
            LastName = request.LastName,
            AvatarUrl = request.AvatarUrl,
            CreatedAt = DateTime.UtcNow
        };

        dbContext.Users.Add(user);
        var saved = await dbContext.SaveChangesAsync(cancellationToken);
        
        return saved > 0;
    }
}
