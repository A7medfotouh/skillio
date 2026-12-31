import type {
  RegisterRequest,
  VerifyEmailRequest,
} from '../../../types/auth.types';
import type { SignUpData } from './signupModel';

export function buildRegisterRequest(data: SignUpData): RegisterRequest {
  const academicYear = data.academicYear.trim();

  return {
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.trim(),
    password: data.password,
    academicYear: academicYear ? Number(academicYear) : null,
    faculty: data.faculty.trim() || null,
    university: data.university.trim() || null,
    linkedInUrl: data.linkedinUrl.trim() || null,
    gitHubUrl: data.githubUrl.trim() || null,
  };
}

export function buildVerifyEmailRequest(
  email: string,
  code: string,
): VerifyEmailRequest {
  return {
    email: email.trim(),
    code: code.trim(),
  };
}
