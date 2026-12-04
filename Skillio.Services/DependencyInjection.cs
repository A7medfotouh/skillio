using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Skillio.Data;
using Skillio.Services.Authentication;
using Skillio.Services.Interfaces.Authentication;
using Skillio.Services.Services.Authentication;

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

        return services;
    }
}

