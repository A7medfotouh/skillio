using Skillio.Services.DTOs.StudentProfile;

namespace Skillio.Services.Interfaces.StudentProfile;

public interface IStudentProfileService
{
    Task<StudentProfileResponse> GetMyProfileAsync(string userId);

    Task<StudentProfileResponse> UpdateMyProfileAsync(
        string userId,
        UpdateStudentProfileRequest request);
}
