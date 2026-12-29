import type {
  RegisterRequest,
  VerifyEmailRequest,
} from '../../../types/auth.types';
import type { SignUpData } from './signupModel';

export function buildRegisterRequest(data: SignUpData): RegisterRequest {
  // TODO: لو الباك إند بيقبل بيانات الطالب (الجامعة/الكلية/السنة/الروابط) في endpoint منفصل بعد التسجيل، اربطها هنا.
  return {
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.trim(),
    password: data.password,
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