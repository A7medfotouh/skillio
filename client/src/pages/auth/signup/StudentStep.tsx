import { SelectField, TextField } from './fields';
import { Icon } from './icons';
import {
  ACADEMIC_YEARS,
  FACULTIES,
  UNIVERSITIES,
  type ChangeField,
  type FieldErrors,
  type SignUpData,
} from './signupModel';

interface StudentStepProps {
  data: SignUpData;
  errors: FieldErrors;
  serverError: string;
  isLoading: boolean;
  onChange: ChangeField;
  onBack: () => void;
  onNext: () => void;
}

export function StudentStep({
  data, errors, serverError, isLoading, onChange, onBack, onNext,
}: StudentStepProps) {
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onNext();
      }}
    >
      <h1>عرفنا عليك أكتر</h1>

      <SelectField
        id="university"
        label="الجامعة"
        placeholder="اختار جامعتك"
        options={UNIVERSITIES}
        value={data.university}
        error={errors.university}
        onChange={(value) => onChange('university', value)}
      />
      <div className="su-row">
        <SelectField
          id="faculty"
          label="الكلية"
          placeholder="اختار كليتك"
          options={FACULTIES}
          value={data.faculty}
          error={errors.faculty}
          onChange={(value) => onChange('faculty', value)}
        />
        <SelectField
          id="academicYear"
          label="السنة الدراسية"
          placeholder="اختار سنتك الدراسية"
          options={ACADEMIC_YEARS}
          value={data.academicYear}
          error={errors.academicYear}
          onChange={(value) => onChange('academicYear', value)}
        />
      </div>

      <TextField
        id="githubUrl"
        type="url"
        label="رابط GitHub"
        optional
        icon="code"
        dir="ltr"
        placeholder="https://github.com/username"
        value={data.githubUrl}
        error={errors.githubUrl}
        onChange={(e) => onChange('githubUrl', e.target.value)}
      />
      <TextField
        id="linkedinUrl"
        type="url"
        label="رابط LinkedIn"
        optional
        icon="link"
        dir="ltr"
        placeholder="https://linkedin.com/in/username"
        value={data.linkedinUrl}
        error={errors.linkedinUrl}
        onChange={(e) => onChange('linkedinUrl', e.target.value)}
      />

      {serverError && (
        <div className="su-alert" role="alert">
          {serverError}
        </div>
      )}

      <div className="su-actions">
        <button
          type="button"
          className="su-button su-secondary"
          onClick={onBack}
          disabled={isLoading}
        >
          <Icon name="arrowRight" /> رجوع
        </button>
        <button type="submit" className="su-button" disabled={isLoading}>
          {isLoading ? (
            'جارٍ إنشاء الحساب...'
          ) : (
            <>
              التالي <Icon name="arrowLeft" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}