using System.Data.Common;
using concord_api.Data;
using concord_api.Entities;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Testcontainers.PostgreSql;

namespace Concord.Tests.Fixtures;

public sealed class ContainerWebAppFixture : WebApplicationFactory<Program>, IAsyncLifetime
{
    private readonly PostgreSqlContainer _postgreSqlContainer = new PostgreSqlBuilder("postgres:18").Build();
    private IConfiguration _config = null;
    public HttpClient Client = null;

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        var connectionString = _postgreSqlContainer.GetConnectionString();
        base.ConfigureWebHost(builder);
        builder.ConfigureAppConfiguration((context, config) => { config.AddUserSecrets<Program>(true); });
        builder.ConfigureServices(services =>
        {
            var dbContextDescriptor = services.SingleOrDefault(descriptor => descriptor.ServiceType ==
                                                                             typeof(IDbContextOptionsConfiguration<
                                                                                 ConcordDbContext>));
            if (dbContextDescriptor != null) services.Remove(dbContextDescriptor);

            var dbConnectionDescriptor = services.SingleOrDefault(d => d.ServiceType ==
                                                                       typeof(DbConnection));

            if (dbConnectionDescriptor != null) services.Remove(dbConnectionDescriptor);

            services.AddDbContext<ConcordDbContext>(options => { options.UseNpgsql(connectionString); });

            services.AddDbContext<ConcordDbContext>(options => { options.UseNpgsql(connectionString); });
        });
    }

    public async Task InitializeAsync()
    {
        await _postgreSqlContainer.StartAsync();

        using var scope = Services.CreateScope();

        _config = scope.ServiceProvider.GetRequiredService<IConfiguration>();

        Client = CreateClient();
        var token = _config["Auth0:TestingToken"]
                    ?? throw new InvalidOperationException("TestingToken not found in configuration");
        Client.DefaultRequestHeaders.Add("Authorization", $"Bearer {token}");


        var dbContext = scope.ServiceProvider.GetRequiredService<ConcordDbContext>();
        await dbContext.Database.EnsureCreatedAsync();
        dbContext.Users.Add(new User
        {
            Id = _config["Auth0:TestUserId"] ??
                 throw new InvalidOperationException("TestUserId not found in configuration"),
            Email = "test@concord.com",
            FirstName = "Test",
            LastName = "User",
            AvatarUrl = "https://example.com/avatar.png",
            CreatedAt = DateTime.UtcNow
        });
        await dbContext.SaveChangesAsync();
    }

    public async Task DisposeAsync()
    {
        Client.Dispose();

        if (_postgreSqlContainer != null)
        {
            await _postgreSqlContainer.StopAsync();
            await _postgreSqlContainer.DisposeAsync();
        }

        await base.DisposeAsync();
    }
}