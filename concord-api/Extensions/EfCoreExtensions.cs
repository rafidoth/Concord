using concord_api.Data;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace concord_api.Extensions;

public static class EfCoreExtensions
{
    public static IServiceCollection AddDatabase(this IServiceCollection services, IConfiguration configuration)
    {
        var dataSourceBuilder = new NpgsqlDataSourceBuilder(configuration.GetConnectionString("PG"));
        dataSourceBuilder.EnableDynamicJson();
        var dataSource = dataSourceBuilder.Build();
        services.AddDbContext<ConcordDbContext>(options => options.UseNpgsql(dataSource));
        return services;
    }
}