import { useState, type SubmitEvent } from 'react';
import { Link } from 'react-router';

import logo from '../../assets/skillio-logo.png';
import { authService } from '../../services/auth.service';
import {
  toForgotPasswordRequest,
  toResetPasswordRequest,
} from './forgotPassword.payloads';
import './ForgotPasswordPage.css';

type Step = 'email' | 'reset' | 'done';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// TODO: طابق القواعد دي مع سياسة كلمة المرور في الباك إند
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

function getErrorMessage(error: unknown): string {
  if (error instanceof TypeError) {
    return 'تعذر الاتصال بالخادم. تأكد من اتصالك وحاول مرة أخرى.';
  }
  if (!(error instanceof Error) || error instanceof SyntaxError) {
    return 'حدث خطأ غير متوقع. حاول مرة أخرى.';
  }

  const status = Number(/^Request failed: (\d{3})$/.exec(error.message)?.[1]);

  if (status >= 500) return 'الخادم غير متاح حاليًا. حاول بعد قليل.';
  if (status === 401) return 'غير مصرح بالعملية. اطلب كودًا جديدًا.';
  if (status === 400) return 'البيانات غير صحيحة. راجعها وحاول مرة أخرى.';
  if (status) return 'تعذر إتمام الطلب. حاول مرة أخرى.';

  return error.message;
}

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function PasswordField({ id, label, value, onChange }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="forgot-field">
      <label htmlFor={id}>{label}</label>
      <div className="forgot-control">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          dir="ltr"
          autoComplete="new-password"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          type="button"
          className="forgot-toggle"
          aria-controls={id}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? 'إخفاء' : 'إظهار'}
        </button>
      </div>
    </div>
  );
}

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function run(action: () => Promise<void>) {
    setError('');
    setIsLoading(true);
    try {
      await action();
    } catch (caught) {
      setError(getErrorMessage(caught));
    } finally {
      setIsLoading(false);
    }
  }

  function handleEmailSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;

    const value = email.trim();
    if (!value) return setError('اكتب بريدك الإلكتروني.');
    if (!EMAIL_PATTERN.test(value)) {
      return setError('صيغة البريد الإلكتروني غير صحيحة.');
    }

    void run(async () => {
      const response = await authService.forgotPassword(
        toForgotPasswordRequest(value)
      );
      setEmail(value);
      setNotice(response.message);
      setStep('reset');
    });
  }

  function handleResetSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;

    if (!/^\d{6}$/.test(code.trim())) {
      return setError('كود التحقق يجب أن يتكون من 6 أرقام.');
    }

    if (!PASSWORD_PATTERN.test(newPassword)) {
      return setError(
        'كلمة المرور لازم 8 أحرف على الأقل، وفيها حرف كبير وحرف صغير ورقم.'
      );
    }

    if (newPassword !== confirmPassword) {
      return setError('كلمتا المرور غير متطابقتين.');
    }

    void run(async () => {
      await authService.resetPassword(
        toResetPasswordRequest({
          email,
          code: code.trim(),
          newPassword,
          confirmPassword,
        })
      );
      setStep('done');
    });
  }

  function backToEmail() {
    setStep('email');
    setCode('');
    setNewPassword('');
    setConfirmPassword('');
    setError('');
    setNotice('');
  }

  return (
    <main className="forgot-page">
      <header>
        <Link to="/">
          <img className="forgot-logo" src={logo} alt="Skillio" />
        </Link>
      </header>

      <section className="forgot-card">
        <h1>استعادة كلمة المرور</h1>
        <p className="forgot-subtitle">
          متقلقش، تقدر تعيّن كلمة مرور جديدة لحسابك من هنا.
        </p>

        {notice && step === 'reset' && (
          <p className="forgot-alert success" role="status">
            {notice}
          </p>
        )}

        {error && (
          <p className="forgot-alert error" role="alert">
            {error}
          </p>
        )}

        {step === 'email' && (
          <form onSubmit={handleEmailSubmit} noValidate>
            <div className="forgot-field">
              <label htmlFor="email">البريد الإلكتروني</label>
              <div className="forgot-control">
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  dir={email ? 'ltr' : 'rtl'}
                  placeholder="اكتب بريدك الإلكتروني"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>
            <button className="forgot-submit" disabled={isLoading}>
              {isLoading ? 'جارٍ الإرسال...' : 'إرسال كود التحقق'}
            </button>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleResetSubmit} noValidate>
            <div className="forgot-field">
              <label htmlFor="code">كود التحقق</label>
              <div className="forgot-control">
                <input
                  id="code"
                  dir="ltr"
                  autoComplete="one-time-code"
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                />
              </div>
            </div>

            <PasswordField
              id="new-password"
              label="كلمة المرور الجديدة"
              value={newPassword}
              onChange={setNewPassword}
            />

            <PasswordField
              id="confirm-password"
              label="تأكيد كلمة المرور"
              value={confirmPassword}
              onChange={setConfirmPassword}
            />

            <button className="forgot-submit" disabled={isLoading}>
              {isLoading ? 'جارٍ الحفظ...' : 'تغيير كلمة المرور'}
            </button>

            <button
              type="button"
              className="forgot-retry"
              disabled={isLoading}
              onClick={backToEmail}
            >
              تغيير البريد أو إعادة إرسال الكود
            </button>
          </form>
        )}

        {step === 'done' && (
          <p className="forgot-alert success" role="status">
            تم تغيير كلمة المرور بنجاح. تقدر تسجل دخولك دلوقتي.
          </p>
        )}

        <Link className="forgot-back" to="/login">
          <span aria-hidden="true">→</span>
          رجوع لتسجيل الدخول
        </Link>
      </section>
    </main>
  );
}
