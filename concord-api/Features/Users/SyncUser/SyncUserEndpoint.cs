using System.Security.Claims;
using concord_api.Extensions;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.Users.SyncUser;

public class SyncUserEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("api/users/sync", async (SyncUserRequest request, IMediator mediator, HttpContext context) =>
        {
            var userId = context.User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userId))
                return Results.Unauthorized();

            var command = new SyncUserCommand(
                UserId: userId,
                Email: request.Email,
                FirstName: request.FirstName ?? "",
                LastName: request.LastName ?? "",
                AvatarUrl: request.AvatarUrl ?? ""
            );

            var success = await mediator.Send(command);
            if (!success)
                return Results.BadRequest(new { message = "Failed to sync user." });

            return Results.Ok(new { message = "User synced successfully." });
        })
        .RequireAuthorization()
        .WithTags("Users");
    }
}
