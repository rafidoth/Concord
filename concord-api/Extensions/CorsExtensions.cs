namespace concord_api.Extensions;

public static class CorsExtensions
{
    public static IServiceCollection AddCorsPolicy(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddCors(options =>
        {
            var clientUrl = configuration["ClientUrl"] ?? "http://localhost:3000";
            var scalarUrl = "http://localhost:5056";
            options.AddPolicy("AllowFrontend", policy =>
            {
                policy.WithOrigins(clientUrl, scalarUrl)
                    .AllowAnyHeader()
                    .AllowAnyMethod()
                    .AllowCredentials();
            });
        });

        return services;
    }

    public static WebApplication ConfigureCorsPolicy(this WebApplication app)
    {
        app.UseCors("AllowFrontend");
        return app;
    }
}