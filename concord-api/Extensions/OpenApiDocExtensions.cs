using Scalar.AspNetCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.AspNetCore.Builder;

namespace concord_api.Extensions
{
    public static class OpenApiDocExtensions
    {
        public static IServiceCollection AddApiDoc(this IServiceCollection services)
        {
            services.AddOpenApi();
            return services;
        }

        public static WebApplication ConfigureApiDoc(this WebApplication app)
        {
            app.MapOpenApi();
            app.MapScalarApiReference();
            return app;
        }
    }
}
