import type {
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from '../../types/auth.types';

export interface ResetFormValues {
  email: string;
  code: string;
  newPassword: string;
  confirmPassword: string;
}

export function toForgotPasswordRequest(email: string): ForgotPasswordRequest {
  // TODO: رجّع object بأسماء الحقول الفعلية من ForgotPasswordRequest
  void email;
  throw new Error('TODO: اربط حقول ForgotPasswordRequest');
}

export function toResetPasswordRequest(
  values: ResetFormValues
): ResetPasswordRequest {
  // TODO: رجّع object بأسماء الحقول الفعلية من ResetPasswordRequest
  void values;
  throw new Error('TODO: اربط حقول ResetPasswordRequest');
}