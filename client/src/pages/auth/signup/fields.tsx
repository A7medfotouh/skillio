import { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from './icons';
import type { SelectOption } from './signupModel';

interface WrapperProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}

function Wrapper({ id, label, optional, error, children }: WrapperProps) {
  return (
    <div className="su-field">
      <label htmlFor={id}>
        {label}
        {optional && <span className="su-optional"> (اختياري)</span>}
      </label>
      <div className="su-control">{children}</div>
      {error && (
        <small id={`${id}-error`} className="su-field-error">
          {error}
        </small>
      )}
    </div>
  );
}

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  icon?: IconName;
};

export function TextField({
  id, label, optional, error, icon, className = '', ...props
}: TextFieldProps) {
  return (
    <Wrapper id={id} label={label} optional={optional} error={error}>
      {icon && (
        <span className="su-icon">
          <Icon name={icon} />
        </span>
      )}
      <input
        {...props}
        id={id}
        className={`su-input ${icon ? 'su-with-icon' : ''} ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
    </Wrapper>
  );
}

type PasswordFieldProps = Omit<TextFieldProps, 'type'> & { value: string };

export function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const { id, label, error, icon = 'lock', value, ...inputProps } = props;

  return (
    <Wrapper id={id} label={label} error={error}>
      <span className="su-icon">
        <Icon name={icon} />
      </span>
      <input
        {...inputProps}
        id={id}
        value={value}
        type={visible ? 'text' : 'password'}
        dir={value ? 'ltr' : 'rtl'}
        className="su-input su-with-icon su-with-toggle"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <button
        type="button"
        className="su-toggle"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
      >
        <Icon name={visible ? 'eyeOff' : 'eye'} />
      </button>
    </Wrapper>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  options: readonly SelectOption[];
  error?: string;
  onChange: (value: string) => void;
}

export function SelectField({
  id, label, placeholder, value, options, error, onChange,
}: SelectFieldProps) {
  return (
    <Wrapper id={id} label={label} error={error}>
      <select
        id={id}
        className="su-input su-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className="su-chevron">
        <Icon name="chevron" />
      </span>
    </Wrapper>
  );
}