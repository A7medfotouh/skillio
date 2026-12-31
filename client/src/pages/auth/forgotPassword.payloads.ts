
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
  return {
    email: email.trim(),
  };
}

export function toResetPasswordRequest(
  values: ResetFormValues
): ResetPasswordRequest {
  return {
    email: values.email.trim(),
    code: values.code.trim(),
    newPassword: values.newPassword,
  };
}
