import { api } from './api';
import type {
  RegisterRequest,
  RegisterResponse,
  VerifyEmailRequest,
  ResendVerificationCodeRequest,
  LoginRequest,
  AuthTokenResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ApiMessageResponse,
} from '../types/auth.types';

export const authService = {
  register: (data: RegisterRequest) =>
    api.post<RegisterResponse>('/Auth/register', data),

  verifyEmail: (data: VerifyEmailRequest) =>
    api.post<ApiMessageResponse>('/Auth/verify-email', data),

  resendVerificationCode: (data: ResendVerificationCodeRequest) =>
    api.post<ApiMessageResponse>('/Auth/resend-verification-code', data),

  login: (data: LoginRequest) =>
    api.post<AuthTokenResponse>('/Auth/login', data),

  forgotPassword: (data: ForgotPasswordRequest) =>
    api.post<ApiMessageResponse>('/Auth/forgot-password', data),

  resetPassword: (data: ResetPasswordRequest) =>
    api.post<ApiMessageResponse>('/Auth/reset-password', data),
};