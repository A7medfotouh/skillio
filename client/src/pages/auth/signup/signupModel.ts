// أسماء الحقول دي للـ UI state فقط، وليست أسماء الـ DTO
export interface SignUpData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  university: string;
  faculty: string;
  academicYear: string;
  githubUrl: string;
  linkedinUrl: string;
}

export type FieldErrors = Partial<Record<keyof SignUpData, string>>;

export type ChangeField = (field: keyof SignUpData, value: string) => void;

export interface SelectOption {
  value: string;
  label: string;
}

export const INITIAL_DATA: SignUpData = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  university: '',
  faculty: '',
  academicYear: '',
  githubUrl: '',
  linkedinUrl: '',
};

export const ACADEMIC_YEARS: readonly SelectOption[] = [
  { value: '1', label: 'الفرقة الأولى' },
  { value: '2', label: 'الفرقة الثانية' },
  { value: '3', label: 'الفرقة الثالثة' },
  { value: '4', label: 'الفرقة الرابعة' },
];

export function validateAccount(data: SignUpData): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.firstName.trim()) errors.firstName = 'اكتب الاسم الأول';
  if (!data.lastName.trim()) errors.lastName = 'اكتب الاسم الأخير';

  if (!data.email.trim()) errors.email = 'اكتب البريد الإلكتروني';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = 'صيغة البريد الإلكتروني غير صحيحة';

  if (data.password.length < 8) {
    errors.password = 'كلمة المرور 8 أحرف على الأقل';
  } else if (
    !/[A-Z]/.test(data.password) ||
    !/[a-z]/.test(data.password) ||
    !/\d/.test(data.password)
  ) {
    errors.password = 'استخدم حرفًا كبيرًا وحرفًا صغيرًا ورقمًا على الأقل';
  }

  if (!data.confirmPassword) errors.confirmPassword = 'أعد كتابة كلمة المرور';
  else if (data.confirmPassword !== data.password)
    errors.confirmPassword = 'كلمتا المرور غير متطابقتين';

  return errors;
}

function isProfileUrl(value: string, host: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      (url.hostname === host || url.hostname === `www.${host}`)
    );
  } catch {
    return false;
  }
}

export function validateStudent(data: SignUpData): FieldErrors {
  const errors: FieldErrors = {};

  if (data.academicYear && !['1', '2', '3', '4'].includes(data.academicYear))
    errors.academicYear = 'اختار سنة دراسية صحيحة';

  if (data.githubUrl && !isProfileUrl(data.githubUrl.trim(), 'github.com'))
    errors.githubUrl = 'اكتب رابط GitHub يبدأ بـ https://github.com/';
  if (data.linkedinUrl && !isProfileUrl(data.linkedinUrl.trim(), 'linkedin.com'))
    errors.linkedinUrl = 'اكتب رابط LinkedIn يبدأ بـ https://linkedin.com/';

  return errors;
}

export function toErrorMessage(error: unknown): string {
  // fetch بيرمي TypeError لما الشبكة تقع
  if (error instanceof TypeError)
    return 'تعذّر الاتصال بالسيرفر. راجع الإنترنت وحاول تاني.';
  if (error instanceof SyntaxError) return 'السيرفر رجّع رد غير متوقع.';
  if (!(error instanceof Error)) return 'حصل خطأ غير متوقع. حاول تاني.';

  const status = Number(/^Request failed: (\d{3})$/.exec(error.message)?.[1]);

  if (!status) return error.message; // رسالة الباك إند
  if (status === 400) return 'راجع البيانات المدخلة وحاول تاني.';
  if (status === 401) return 'غير مصرح لك بتنفيذ العملية دي.';
  if (status >= 500) return 'في مشكلة في السيرفر. حاول بعد شوية.';
  return `تعذّر تنفيذ الطلب (${status}).`;
}
