using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Options;
using MimeKit;
using Skillio.Data.Enums;
using Skillio.Services.Authentication;
using Skillio.Services.Interfaces.Authentication;

namespace Skillio.Services.Services.Authentication;

public class EmailService : IEmailService
{
    private readonly EmailSettings _settings;

    public EmailService(IOptions<EmailSettings> options)
    {
        _settings = options.Value;
    }

    public async Task SendCodeAsync(
        string email,
        string code,
        CodePurpose purpose)
    {
        var subject = purpose switch
        {
            CodePurpose.VerifyEmail => "Verify your Skillio account",
            CodePurpose.ResetPassword => "Reset your Skillio password",
            _ => throw new ArgumentOutOfRangeException(nameof(purpose))
        };

        var action = purpose switch
        {
            CodePurpose.VerifyEmail => "verify your email address",
            CodePurpose.ResetPassword => "reset your password",
            _ => throw new ArgumentOutOfRangeException(nameof(purpose))
        };

        var message = new MimeMessage();

        message.From.Add(new MailboxAddress(
            _settings.SenderName,
            _settings.SenderEmail));

        message.To.Add(MailboxAddress.Parse(email));
        message.Subject = subject;

        message.Body = new TextPart("plain")
        {
            Text = $"""
                Hello,

                Use the following code to {action}:

                {code}

                This code expires in 10 minutes.

                If you did not request this, you can ignore this email.

                Skillio Team
                """
        };

        using var client = new SmtpClient();

        // Temporary development workaround:
        // Keep certificate validation enabled, but skip revocation checks.
        client.CheckCertificateRevocation = false;

        var socketOptions = _settings.EnableSsl
            ? SecureSocketOptions.StartTls
            : SecureSocketOptions.None;

        await client.ConnectAsync(
            _settings.Host,
            _settings.Port,
            socketOptions);

        await client.AuthenticateAsync(
            _settings.Username,
            _settings.Password);

        await client.SendAsync(message);

        await client.DisconnectAsync(true);
    }
}
