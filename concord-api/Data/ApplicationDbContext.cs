using concord_api.Entities;
using Microsoft.EntityFrameworkCore;

namespace concord_api.Data;

public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : DbContext(options)
{
    public DbSet<User> Users { get; set; }
    public DbSet<QuestionSet> Sets { get; set; }
    public DbSet<Question> Questions { get; set; }
    public DbSet<Attempt> Attempts { get; set; }
    public DbSet<Response> Responses { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        builder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
    }
}
