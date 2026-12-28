import { useState, type ReactNode, type SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router';

import skillioLogo from '../../assets/skillio-logo.png';
// TODO: adjust this path/export to match your existing useAuth hook.
import { useAuth } from '../../hooks/useAuth';
import type { LoginRequest } from '../../types/auth.types';
import './LoginPage.css';

interface FieldErrors {
  email?: string;
  password?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function validate(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {};

  if (!email) errors.email = 'البريد الإلكتروني مطلوب.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'اكتب بريد إلكتروني صحيح.';

  if (!password) errors.password = 'كلمة المرور مطلوبة.';

  return errors;
}

function getLoginError(error: unknown): string {
  // fetch throws TypeError when the request never reaches a server
  if (error instanceof TypeError) {
    return 'تعذر الاتصال بالسيرفر. تأكد من الإنترنت وحاول تاني.';
  }

  if (!(error instanceof Error)) return 'حصل خطأ غير متوقع. حاول تاني.';

  // api.ts uses this text only when the response has no "message"
  const status = Number(/^Request failed: (\d{3})$/.exec(error.message)?.[1]);

  if (status === 400) return 'البيانات المدخلة غير صحيحة. راجعها وحاول تاني.';
  if (status === 401) return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
  if (status >= 500) return 'في مشكلة في السيرفر دلوقتي. حاول بعد شوية.';
  if (status) return 'تعذر تسجيل الدخول. حاول تاني.';
  if (error instanceof SyntaxError) return 'رد السيرفر غير مفهوم. حاول تاني.';

  return error.message;
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  // TODO: "remember me" is UI only until the auth layer supports it.
  const [rememberMe, setRememberMe] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    const errors = validate(trimmedEmail, password);
    setFieldErrors(errors);
    setFormError('');
    if (errors.email || errors.password) return;

    setIsSubmitting(true);
    try {
      // TODO: confirm these property names against types/auth.types.ts
      const data: LoginRequest = { email: trimmedEmail, password };
      await login(data);
      navigate('/home', { replace: true });
    } catch (error) {
      setFormError(getLoginError(error));
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <Link to="/" className="login-logo">
        <img src={skillioLogo} alt="Skillio" width={94} height={35} />
      </Link>

      <section className="login-card">
        <header className="login-header">
          <h1>أهلاً بعودتك!</h1>
          <p>سجّل دخولك وكمل من حيث وقفت في Skillio.</p>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="login-alert" role="alert">
              {formError}
            </div>
          )}

          <div className="login-field">
            <label htmlFor="email">البريد الإلكتروني</label>
            <div className="login-input">
              <Icon>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </Icon>
              <input
                id="email"
                name="email"
                type="email"
                dir={email ? 'ltr' : 'rtl'}
                autoComplete="email"
                placeholder="اكتب بريدك الإلكتروني"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setFieldErrors((current) => ({ ...current, email: undefined }));
                }}
                disabled={isSubmitting}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
              />
            </div>
            {fieldErrors.email && (
              <span id="email-error" className="login-field-error">
                {fieldErrors.email}
              </span>
            )}
          </div>

          <div className="login-field">
            <label htmlFor="password">كلمة المرور</label>
            <div className="login-input">
              <Icon>
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </Icon>
              <input
                id="password"
                name="password"
                type={isPasswordVisible ? 'text' : 'password'}
                dir={password ? 'ltr' : 'rtl'}
                autoComplete="current-password"
                placeholder="اكتب كلمة المرور"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setFieldErrors((current) => ({ ...current, password: undefined }));
                }}
                disabled={isSubmitting}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? 'password-error' : undefined}
              />
              <button
                type="button"
                className="login-toggle"
                onClick={() => setIsPasswordVisible((current) => !current)}
                aria-label={isPasswordVisible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                aria-pressed={isPasswordVisible}
              >
                <Icon>
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  {isPasswordVisible && <path d="m4 4 16 16" />}
                </Icon>
              </button>
            </div>
            {fieldErrors.password && (
              <span id="password-error" className="login-field-error">
                {fieldErrors.password}
              </span>
            )}
          </div>

          <div className="login-options">
            <label className="login-remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              افتكرني
            </label>
            <Link to="/forgot-password">نسيت كلمة المرور؟</Link>
          </div>

          <button type="submit" className="login-submit" disabled={isSubmitting}>
            {isSubmitting ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
          </button>
        </form>

        <p className="login-footer">
          معندكش حساب؟ <Link to="/signup">إنشاء حساب جديد</Link>
        </p>
      </section>
    </main>
  );
}