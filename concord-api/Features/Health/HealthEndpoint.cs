using concord_api.Extensions;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace concord_api.Features.Health;

public class HealthEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("api/health", () => 
        {
            return Results.Ok(new 
            { 
                status = "Healthy",
                timestamp = DateTime.UtcNow
            });
        })
        .AllowAnonymous()
        .WithTags("Health");
    }
}
