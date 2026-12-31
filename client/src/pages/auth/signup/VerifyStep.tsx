import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { authService } from '../../../services/auth.service';
import { Icon } from './icons';
import { toErrorMessage } from './signupModel';
import { buildVerifyEmailRequest } from './signupPayload';

interface VerifyStepProps {
  email: string;
  initialMessage: string;
  initialResendAvailable: boolean;
  onEditEmail: () => void;
  onBack: () => void;
}

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

// يدعم الأرقام العربية من كيبورد الموبايل
function toDigits(value: string): string {
  return value
    .replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 0xf))
    .replace(/\D/g, '');
}

export function VerifyStep({ email, initialMessage, initialResendAvailable, onEditEmail, onBack }: VerifyStepProps) {
  const navigate = useNavigate();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const [code, setCode] = useState<string[]>(() => Array(CODE_LENGTH).fill(''));
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(initialMessage);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(
    initialResendAvailable ? 0 : RESEND_COOLDOWN_SECONDS,
  );

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setTimeout(
      () => setResendSeconds((seconds) => Math.max(0, seconds - 1)),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  function handleChange(index: number, raw: string) {
    const digits = toDigits(raw);
    if (raw && !digits) return;

    const next = [...code];
    if (!digits) {
      next[index] = '';
    } else {
      digits
        .slice(0, CODE_LENGTH - index)
        .split('')
        .forEach((digit, offset) => {
          next[index + offset] = digit;
        });
      inputs.current[Math.min(index + digits.length, CODE_LENGTH - 1)]?.focus();
    }
    setCode(next);
    setError('');
  }

  async function handleVerify() {
    if (isLoading) return;

    const value = code.join('');
    if (value.length !== CODE_LENGTH) {
      setError('أدخل الكود المكوّن من 6 أرقام.');
      return;
    }

    const payload = buildVerifyEmailRequest(email, value);
    setIsLoading(true);
    setError('');
    try {
      await authService.verifyEmail(payload);
      navigate('/login', { replace: true });
    } catch (caught) {
      setError(toErrorMessage(caught));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResend() {
    if (isResending || resendSeconds > 0) return;

    setIsResending(true);
    setError('');
    setNotice('');
    try {
      const response = await authService.resendVerificationCode({ email });
      setNotice(response.message || 'لو الحساب موجود وغير مفعل، هنبعتلك كود جديد.');
      setResendSeconds(RESEND_COOLDOWN_SECONDS);
      setCode(Array(CODE_LENGTH).fill(''));
      inputs.current[0]?.focus();
    } catch (caught) {
      setError(toErrorMessage(caught));
      // Keep the button available after a server-side failure.
    } finally {
      setIsResending(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void handleVerify();
      }}
    >
      <h1>فاضل خطوة ونبدأ!</h1>
      <p className="su-subtitle">
        بعتنالك كود تأكيد على بريدك الإلكتروني. اكتبه هنا عشان نفعّل حسابك.
      </p>

      <div className="su-email">
        <Icon name="mail" />
        <bdi dir="ltr">{email}</bdi>
        <button type="button" className="su-link" onClick={onEditEmail}>
          تعديل
        </button>
      </div>

      <fieldset className="su-code" disabled={isLoading}>
        <legend>كود التأكيد</legend>
        <div className="su-code-boxes" dir="ltr">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputs.current[index] = element;
              }}
              value={digit}
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              autoFocus={index === 0}
              aria-label={`الرقم ${index + 1} من ${CODE_LENGTH}`}
              onFocus={(e) => e.target.select()}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !digit && index > 0) {
                  inputs.current[index - 1]?.focus();
                }
              }}
            />
          ))}
        </div>
        <small>أدخل الكود المكوّن من 6 أرقام.</small>
      </fieldset>

      <div className="su-resend">
        <span>موصلش الكود؟</span>
        <button
          type="button"
          className="su-link"
          onClick={() => void handleResend()}
          disabled={isResending || resendSeconds > 0}
        >
          {isResending
            ? 'جارٍ إرسال الكود...'
            : resendSeconds > 0
              ? `إعادة الإرسال بعد ${resendSeconds} ثانية`
              : 'إعادة إرسال الكود'}
        </button>
      </div>

      {notice && <small role="status">{notice}</small>}

      {error && (
        <div className="su-alert" role="alert">
          {error}
        </div>
      )}

      <button type="submit" className="su-button" disabled={isLoading}>
        {isLoading ? 'جارٍ التأكيد...' : 'تأكيد البريد الإلكتروني'}
      </button>
      <button
        type="button"
        className="su-link su-back"
        onClick={onBack}
        disabled={isLoading || isResending}
      >
        <Icon name="arrowRight" /> الرجوع لتعديل البيانات
      </button>
    </form>
  );
}