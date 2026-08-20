using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Configuration;
using Microsoft.AspNetCore.Builder;
using System;

namespace concord_api.Extensions
{
    public static class CorsExtensions
    {
        public static IServiceCollection AddCorsPolicy(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddCors(options =>
            {
                var clientUrl = configuration["ClientUrl"] ?? "http://localhost:3000";
                options.AddPolicy("AllowFrontend", policy =>
                {
                    policy.WithOrigins(clientUrl)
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
}
