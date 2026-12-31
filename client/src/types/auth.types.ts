export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  academicYear: number | null;
  faculty: string | null;
  university: string | null;
  linkedInUrl: string | null;
  gitHubUrl: string | null;
}

export interface RegisterResponse {
  message: string;
  email: string;
  requiresEmailVerification: boolean;
  verificationEmailSent: boolean;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}

export interface ResendVerificationCodeRequest {
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthTokenResponse {
  accessToken: string;
  expiresAt: string;
  tokenType: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  code: string;
  newPassword: string;
}

export interface ApiMessageResponse {
  message: string;
}