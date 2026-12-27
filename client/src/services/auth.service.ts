import { api } from './api';
import type {
  RegisterRequest,
  RegisterResponse,
  VerifyEmailRequest,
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

  login: (data: LoginRequest) =>
    api.post<AuthTokenResponse>('/Auth/login', data),

  forgotPassword: (data: ForgotPasswordRequest) =>
    api.post<ApiMessageResponse>('/Auth/forgot-password', data),

  resetPassword: (data: ResetPasswordRequest) =>
    api.post<ApiMessageResponse>('/Auth/reset-password', data),
};
