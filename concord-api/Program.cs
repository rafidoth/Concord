using System.Text.Json.Serialization;
using concord_api.Extensions;
using FluentValidation;
using Serilog;

var builder = WebApplication.CreateBuilder(args);
builder.Host.UseSerilog((context, configuration) =>
    configuration.ReadFrom.Configuration(context.Configuration)
        .WriteTo.Console()
        .Enrich.FromLogContext());

builder.Services.AddValidatorsFromAssemblyContaining<Program>();
builder.Services
    .AddDatabase(builder.Configuration)
    .AddApplicationServices()
    .AddIdentityHandlersAndStores(builder.Configuration)
    .AddCorsPolicy(builder.Configuration)
    .AddApiDoc()
    .AddEndpoints(typeof(Program).Assembly);
builder.Services.AddHttpClient();
builder.Services.AddControllers()
    .AddJsonOptions(options => { options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles; });
builder.Services.AddProblemDetails();


var app = builder.Build();
app.ConfigureApiDoc(builder.Configuration);
app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        context.Response.StatusCode = 500;
        context.Response.ContentType = "application/json";
        await context.Response.WriteAsync("{\"error\": \"Internal server error\"}");
    });
});
app.UseHttpsRedirection();
app.ConfigureCorsPolicy().ConfigureIdentityAuth();
app.MapControllers();
app.MapEndpoints();
app.Run();