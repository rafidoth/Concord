using concord_api.Entities;
using Microsoft.EntityFrameworkCore;

namespace concord_api.Data;

public class ConcordDbContext(DbContextOptions<ConcordDbContext> options) : DbContext(options)
{
    public DbSet<User> Users { get; set; }
    public DbSet<QuestionSet> QuestionSets { get; set; }
    public DbSet<Question> Questions { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        builder.ApplyConfigurationsFromAssembly(typeof(ConcordDbContext).Assembly);
    }
}
