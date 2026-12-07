using Microsoft.OpenApi;
using Skillio.Api.Authentication;
using Skillio.Api.Middleware;
using Skillio.Data.Context;
using Skillio.Data.SeedData;
using Skillio.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddApplicationServices(builder.Configuration);

builder.Services.AddJwtAuthentication(builder.Configuration);

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Skillio API",
        Version = "v1",
        Description = "Skillio Graduation Project API"
    });

    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter your JWT access token."
    });

    options.AddSecurityRequirement(document =>
        new OpenApiSecurityRequirement
        {
            [new OpenApiSecuritySchemeReference("Bearer", document)] = []
        });
});

builder.Services.AddScoped<Skillio.Services.Interfaces.TrackSkills.ITrackSkillService, Skillio.Services.Services.TrackSkills.TrackSkillService>();

builder.Services.AddScoped<Skillio.Services.Interfaces.Roadmaps.IRoadmapService, Skillio.Services.Services.Roadmaps.RoadmapService>();

builder.Services.AddScoped<Skillio.Services.Interfaces.Assessment.IAssessmentService, Skillio.Services.Services.Assessment.AssessmentService>();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await CatalogSeeder.SeedAsync(dbContext);
}

app.UseMiddleware<ExceptionHandlingMiddleware>();

app.UseSwagger();

app.UseSwaggerUI(options =>
{
    options.SwaggerEndpoint("/swagger/v1/swagger.json", "Skillio API v1");
    options.RoutePrefix = "swagger";
});

app.UseHttpsRedirection();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();


