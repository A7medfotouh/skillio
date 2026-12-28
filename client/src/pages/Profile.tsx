import { useEffect, useState } from 'react';
import { Navigate } from 'react-router';
import MySkills from '../components/profile/MySkills';
import { useAuth } from '../hooks/useAuth';
import { profileService } from '../services/profile.service';
import type { StudentProfile, UpdateStudentProfileRequest } from '../types/profile.types';
import './Profile.css';

const years = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة'];
const textFields = [
  { key: 'university', label: 'الجامعة', type: 'text' },
  { key: 'faculty', label: 'الكلية', type: 'text' },
  { key: 'gitHubUrl', label: 'GitHub', type: 'url' },
  { key: 'linkedInUrl', label: 'LinkedIn', type: 'url' },
] as const;

const clean = (value: string | null) => value?.trim() || null;

function Profile() {
  const { token } = useAuth();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!token) return;
    let ignore = false;
    profileService
      .getMyProfile(token)
      .then((data) => {
        if (!ignore) setProfile(data);
      })
      .catch(() => {
        if (!ignore) setStatus('تعذر تحميل البيانات.');
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  if (!token) return <Navigate to="/login" replace />;
  if (!profile) return <main className="profile container">{status || 'جاري التحميل...'}</main>;

  const update = (changes: Partial<UpdateStudentProfileRequest>) => {
    setProfile({ ...profile, ...changes });
    setStatus('');
  };

  const save = async () => {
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
    } catch {
      setStatus('تعذر حفظ التعديلات، راجع البيانات.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="profile container">
      <h1>البروفايل</h1>
      <p>{profile.firstName} {profile.lastName}</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void save();
        }}
      >
        <section className="profile-card">
          <h2>بياناتك</h2>
          {textFields.map((field) => (
            <label key={field.key}>
              {field.label}
              <input
                type={field.type}
                dir={field.type === 'url' ? 'ltr' : undefined}
                maxLength={field.type === 'text' ? 100 : undefined}
                value={profile[field.key] ?? ''}
                onChange={(e) => update({ [field.key]: e.target.value })}
              />
            </label>
          ))}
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
          <button type="submit" disabled={saving}>{saving ? 'جاري الحفظ...' : 'حفظ التعديلات'}</button>
          <p role="status">{status}</p>
        </section>
      </form>
      <MySkills token={token} />
    </main>
  );
}

export default Profile;
