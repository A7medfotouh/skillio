import { useEffect, useState } from 'react';
import { Navigate } from 'react-router';
import MySkills from '../components/profile/MySkills';
import { useAuth } from '../hooks/useAuth';
import { profileService } from '../services/profile.service';
import type { StudentProfile, UpdateStudentProfileRequest } from '../types/profile.types';
import { getErrorMessage } from '../components/student/errors';
import StudentLayout from '../components/student/StudentLayout';

const years = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة'];
const textFields = [
  { key: 'university', label: 'الجامعة', type: 'text' },
  { key: 'faculty', label: 'الكلية', type: 'text' },
  { key: 'gitHubUrl', label: 'GitHub', type: 'url' },
  { key: 'linkedInUrl', label: 'LinkedIn', type: 'url' },
] as const;

const clean = (value: string | null) => value?.trim() || null;

function isWebUrl(value: string) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function Profile() {
  const { token } = useAuth();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<'gitHubUrl' | 'linkedInUrl', string>>>({});

  useEffect(() => {
    if (!token) return;
    let ignore = false;
    profileService
      .getMyProfile(token)
      .then((data) => {
        if (!ignore) setProfile(data);
      })
      .catch((reason: unknown) => {
        if (!ignore) setStatus(getErrorMessage(reason));
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  if (!token) return <Navigate to="/login" replace />;
  if (!profile) {
    return (
      <StudentLayout name="طالب">
        <p role="status">{status || 'جاري التحميل...'}</p>
      </StudentLayout>
    );
  }

  const update = (changes: Partial<UpdateStudentProfileRequest>) => {
    setProfile({ ...profile, ...changes });
    setStatus('');
    setErrors({});
  };

  const save = async () => {
    const invalid: typeof errors = {};
    for (const key of ['gitHubUrl', 'linkedInUrl'] as const) {
      const value = clean(profile[key]);
      if (value && !isWebUrl(value)) invalid[key] = 'اكتب لينك صحيح يبدأ بـ https://';
    }
    setErrors(invalid);
    if (Object.keys(invalid).length > 0) return;

    setSaving(true);
    setStatus('');
    try {
      const data = await profileService.updateMyProfile(
        {
          academicYear: profile.academicYear,
          mainTrackId: profile.mainTrackId,
          bio: clean(profile.bio),
          university: clean(profile.university),
          faculty: clean(profile.faculty),
          gitHubUrl: clean(profile.gitHubUrl),
          linkedInUrl: clean(profile.linkedInUrl),
        },
        token,
      );
      setProfile(data);
      setStatus('تم حفظ التعديلات.');
    } catch (reason) {
      setStatus(getErrorMessage(reason));
    } finally {
      setSaving(false);
    }
  };


  const field = ({ key, label, type }: (typeof textFields)[number]) => (
    <label key={key}>
      {label}
      <input
        type={type}
        dir={type === 'url' ? 'ltr' : undefined}
        maxLength={type === 'text' ? 100 : undefined}
        value={profile[key] ?? ''}
        onChange={(e) => update({ [key]: e.target.value })}
        aria-invalid={Boolean(key === 'gitHubUrl' || key === 'linkedInUrl' ? errors[key] : false)}
      />
      {(key === 'gitHubUrl' || key === 'linkedInUrl') && errors[key] && (
        <span className="field-error" role="alert">{errors[key]}</span>
      )}
    </label>
  );
  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <StudentLayout name={fullName}>
      <h1>البروفايل</h1>
      <p>راجع بياناتك الأكاديمية والشخصية، وحدّث مهاراتك.</p>

      <section className="card">
        <span className="avatar">{profile.firstName.charAt(0)}</span>
        <h2>{fullName}</h2>
        <p>{[profile.university, profile.faculty].filter(Boolean).join(' — ')}</p>
      </section>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void save();
        }}
      >
        <section className="card">
          <h2>البيانات الشخصية</h2>
          <div className="grid-2">
            <label>الاسم الأول<input value={profile.firstName} disabled /></label>
            <label>الاسم الأخير<input value={profile.lastName} disabled /></label>
          </div>
        </section>
        <section className="card">
          <h2>البيانات الأكاديمية</h2>
          <div className="grid-3">
            {textFields.slice(0, 2).map(field)}
            <label>
              السنة الدراسية
              <select
                value={profile.academicYear ?? ''}
                onChange={(e) => update({ academicYear: Number(e.target.value) || null })}
              >
                <option value="">اختر السنة</option>
                {years.map((year, i) => (
                  <option key={year} value={i + 1}>الفرقة {year}</option>
                ))}
              </select>
            </label>
          </div>
        </section>
        <section className="card">
          <h2>روابط حساباتك</h2>
          <div className="grid-2">{textFields.slice(2).map(field)}</div>
          <button type="submit" className="btn" disabled={saving}>{saving ? 'جاري الحفظ...' : 'حفظ التعديلات'}</button>
          <p role="status">{status}</p>
        </section>
      </form>
      <MySkills token={token} />
    </StudentLayout>
  );
}

export default Profile;
