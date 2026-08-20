using Auth0.AspNetCore.Authentication.Api;
using concord_api.Exceptions;
using Microsoft.AspNetCore.Authentication.JwtBearer;

namespace concord_api.Extensions;

public static class IdentityExtensions
{
    public static IServiceCollection AddIdentityHandlersAndStores(
        this IServiceCollection services, IConfiguration configuration)
    {
        services.AddAuth0ApiAuthentication(options =>
        {
            // The Auth0 SDK expects 'Domain' instead of 'Authority' (e.g. "tenant.auth0.com")
            options.Domain = configuration["Auth0:Domain"] ?? configuration["Auth0:Authority"]?.Replace("https://", "").TrimEnd('/') ?? 
                             throw new EnvironmentVariableNotSetException("Auth0:Domain");
                             
            options.Audience = configuration["Auth0:Audience"] ??
                               throw new EnvironmentVariableNotSetException("Auth0:Audience");
        });

        services.AddAuthorization();

        return services;
    }

    public static WebApplication ConfigureIdentityAuth(this WebApplication app)
    {
        app.UseAuthentication();
        app.UseAuthorization();
        return app;
    }
}