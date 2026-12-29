import { Link } from 'react-router';
import { PasswordField, TextField } from './fields';
import { Icon } from './icons';
import type { ChangeField, FieldErrors, SignUpData } from './signupModel';

interface AccountStepProps {
  data: SignUpData;
  errors: FieldErrors;
  onChange: ChangeField;
  onNext: () => void;
}

export function AccountStep({ data, errors, onChange, onNext }: AccountStepProps) {
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onNext();
      }}
    >
      <h1>يلا نبدأ مع Skillio</h1>
      <p className="su-subtitle">
        أنشئ حسابك وابدأ استكشف التراكات والمهارات المناسبة ليك.
      </p>

      <div className="su-row">
        <TextField
          id="firstName"
          label="الاسم الأول"
          placeholder="مثال: أحمد"
          autoComplete="given-name"
          value={data.firstName}
          error={errors.firstName}
          onChange={(e) => onChange('firstName', e.target.value)}
        />
        <TextField
          id="lastName"
          label="الاسم الأخير"
          placeholder="مثال: محمد"
          autoComplete="family-name"
          value={data.lastName}
          error={errors.lastName}
          onChange={(e) => onChange('lastName', e.target.value)}
        />
      </div>

      <TextField
        id="email"
        type="email"
        label="البريد الإلكتروني"
        icon="mail"
        dir="ltr"
        placeholder="name@university.edu.eg"
        autoComplete="email"
        value={data.email}
        error={errors.email}
        onChange={(e) => onChange('email', e.target.value)}
      />
      <PasswordField
        id="password"
        label="كلمة المرور"
        placeholder="8 أحرف على الأقل"
        autoComplete="new-password"
        value={data.password}
        error={errors.password}
        onChange={(e) => onChange('password', e.target.value)}
      />
      <PasswordField
        id="confirmPassword"
        label="تأكيد كلمة المرور"
        placeholder="أعد كتابة كلمة المرور"
        autoComplete="new-password"
        value={data.confirmPassword}
        error={errors.confirmPassword}
        onChange={(e) => onChange('confirmPassword', e.target.value)}
      />

      <button type="submit" className="su-button">
        التالي <Icon name="arrowLeft" />
      </button>

      <p className="su-footer">
        عندك حساب بالفعل؟ <Link to="/login">سجّل دخول</Link>
      </p>
    </form>
  );
}