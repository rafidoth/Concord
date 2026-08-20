using concord_api.Extensions;
using MediatR;

namespace concord_api.Features.Users.CreateNewUser;

public class CreateNewUserEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("api/webhooks/auth0/user",
                async (
                    CreateNewUserRequest request,
                    IMediator mediator, HttpContext context,
                    IConfiguration configuration
                ) =>
                {
                    var secret = context.Request.Headers["x-auth0-secret"].FirstOrDefault();
                    if (secret != configuration["Auth0.WebHookSecret"])
                        return Results.Unauthorized();

                    var command = new CreateNewUserCommand(
                        request.Auth0Id,
                        request.Email,
                        request.FirstName ?? "",
                        request.LastName ?? "",
                        request.CreatedAt
                    );

                    var success = await mediator.Send(command);

                    if (!success)
                        return Results.BadRequest(new { message = "Failed to create user in the database." });

                    return Results.Ok(new { message = "User synced successfully." });
                })
            .AllowAnonymous()
            .Produces(StatusCodes.Status200OK)
            .Produces(StatusCodes.Status401Unauthorized)
            .Produces(StatusCodes.Status400BadRequest)
            .WithTags("Webhooks");
    }
}