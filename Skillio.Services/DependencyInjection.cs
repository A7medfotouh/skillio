using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Skillio.Data;
using Skillio.Services.Authentication;
using Skillio.Services.Interfaces.Authentication;
using Skillio.Services.Interfaces.StudentProfile;
using Skillio.Services.Interfaces.Tracks;
using Skillio.Services.Interfaces.Skills;
using Skillio.Services.Interfaces.StudentSkills;
using Skillio.Services.Services.Authentication;
using Skillio.Services.Services.StudentProfile;
using Skillio.Services.Services.Tracks;
using Skillio.Services.Services.Skills;
using Skillio.Services.Services.StudentSkills;

namespace Skillio.Services;

public static class DependencyInjection
{
    public static IServiceCollection AddApplicationServices(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddDataServices(configuration);

        services.Configure<JwtSettings>(
            configuration.GetSection("Jwt"));

        services.Configure<EmailSettings>(
            configuration.GetSection("Email"));

        services.AddScoped<IJwtTokenService, JwtTokenService>();
        services.AddScoped<IEmailCodeService, EmailCodeService>();
        services.AddScoped<IEmailService, EmailService>();
        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IStudentProfileService, StudentProfileService>();
        services.AddScoped<ITrackService, TrackService>();
        services.AddScoped<ISkillService, SkillService>();
        services.AddScoped<IStudentSkillService, StudentSkillService>();

        return services;
    }
}



