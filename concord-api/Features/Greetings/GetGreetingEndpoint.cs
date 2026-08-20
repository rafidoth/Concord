using System.Security.Claims;
using concord_api.Extensions;

namespace concord_api.Features.Greetings;

public class GetGreetingEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("api/secure-text", (HttpContext context) =>
            {
                var auth0UserId = context.User.FindFirstValue(ClaimTypes.NameIdentifier);

                return Results.Ok(new
                {
                    text = $"Hello from the .NET backend! Your Auth0 ID is: {auth0UserId}"
                });
            })
            .RequireAuthorization() // This enforces the Auth0 JWT validation!
            .WithTags("Greetings");
    }
}