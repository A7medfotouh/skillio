import { useState } from 'react';
import logo from '../../assets/skillio-logo.png';
import { authService } from '../../services/auth.service';
import { AccountStep } from './signup/AccountStep';
import { Icon } from './signup/icons';
import {
  INITIAL_DATA,
  toErrorMessage,
  validateAccount,
  validateStudent,
  type ChangeField,
  type FieldErrors,
  type SignUpData,
} from './signup/signupModel';
import { buildRegisterRequest } from './signup/signupPayload';
import { StudentStep } from './signup/StudentStep';
import { VerifyStep } from './signup/VerifyStep';
import './SignUpPage.css';

const STEPS = ['بيانات الحساب', 'بيانات الطالب', 'تأكيد البريد الإلكتروني'];

export default function SignUpPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<SignUpData>(INITIAL_DATA);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [registered, setRegistered] = useState('');
  const [registrationMessage, setRegistrationMessage] = useState('');
  const [verificationEmailSent, setVerificationEmailSent] = useState(true);

  const handleChange: ChangeField = (field, value) => {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setServerError('');
  };

  function handleAccountNext() {
    const found = validateAccount(data);
    setErrors(found);
    if (Object.keys(found).length === 0) setStep(2);
  }

  async function handleRegister() {
    if (isLoading) return;

    const found = validateStudent(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // لو نفس البيانات اتسجلت قبل كده، ما نبعتهاش تاني
    const snapshot = JSON.stringify(data);
    if (snapshot === registered) {
      setStep(3);
      return;
    }

    const payload = buildRegisterRequest(data);
    if (!payload) {
      setServerError('ربط التسجيل لسه ما اكتملش (TODO في signupPayload.ts).');
      return;
    }

    setIsLoading(true);
    setServerError('');
    try {
      const response = await authService.register(payload);
      setRegistrationMessage(response.message);
      setVerificationEmailSent(response.verificationEmailSent);
      setRegistered(snapshot);
      setStep(3);
    } catch (caught) {
      setServerError(toErrorMessage(caught));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="su-page">
      <img className="su-logo" src={logo} alt="Skillio" />

      <section className="su-card">
        <ol className="su-steps">
          {STEPS.map((label, index) => {
            const number = index + 1;
            const state =
              number < step ? 'done' : number === step ? 'active' : 'next';

            return (
              <li
                key={label}
                className={`su-step su-step-${state}`}
                aria-current={state === 'active' ? 'step' : undefined}
              >
                <span className="su-step-number">
                  {state === 'done' ? <Icon name="check" /> : number}
                </span>
                {label}
              </li>
            );
          })}
        </ol>

        {step === 1 && (
          <AccountStep
            data={data}
            errors={errors}
            onChange={handleChange}
            onNext={handleAccountNext}
          />
        )}
        {step === 2 && (
          <StudentStep
            data={data}
            errors={errors}
            serverError={serverError}
            isLoading={isLoading}
            onChange={handleChange}
            onBack={() => setStep(1)}
            onNext={() => void handleRegister()}
          />
        )}
        {step === 3 && (
          <VerifyStep
            email={data.email.trim()}
            initialMessage={registrationMessage}
            initialResendAvailable={!verificationEmailSent}
            onEditEmail={() => setStep(1)}
            onBack={() => setStep(2)}
          />
        )}
      </section>
    </main>
  );
}