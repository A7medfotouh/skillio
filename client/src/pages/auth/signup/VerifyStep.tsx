import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { authService } from '../../../services/auth.service';
import { Icon } from './icons';
import { toErrorMessage } from './signupModel';
import { buildVerifyEmailRequest } from './signupPayload';

interface VerifyStepProps {
  email: string;
  onEditEmail: () => void;
  onBack: () => void;
}

const CODE_LENGTH = 6;

// يدعم الأرقام العربية من كيبورد الموبايل
function toDigits(value: string): string {
  return value
    .replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 0xf))
    .replace(/\D/g, '');
}

export function VerifyStep({ email, onEditEmail, onBack }: VerifyStepProps) {
  const navigate = useNavigate();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const [code, setCode] = useState<string[]>(() => Array(CODE_LENGTH).fill(''));
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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
    if (!payload) {
      setError('ربط التأكيد لسه ما اكتملش (TODO في signupPayload.ts).');
      return;
    }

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
          // TODO: اربط endpoint إعادة الإرسال ومدة الانتظار لما يتوفروا
          onClick={() => setNotice('إعادة إرسال الكود غير متاحة حالياً.')}
        >
          إعادة إرسال الكود
        </button>
      </div>
      <small>تقدر تطلب إعادة إرسال الكود بعد انتهاء فترة الانتظار.</small>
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
        disabled={isLoading}
      >
        <Icon name="arrowRight" /> الرجوع لتعديل البيانات
      </button>
    </form>
  );
}