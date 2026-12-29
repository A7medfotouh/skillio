import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { profileService } from '../services/profile.service';
import type { StudentProfile } from '../types/profile.types';
import StudentLayout from '../components/student/StudentLayout';
import { getErrorMessage } from '../components/student/errors';
import { activity, chats, groups, progress } from './home.sample';

function Home() {
  const { token } = useAuth();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;
    let ignore = false;
    profileService
      .getMyProfile(token)
      .then((data) => {
        if (!ignore) setProfile(data);
      })
      .catch((reason: unknown) => {
        if (!ignore) setError(getErrorMessage(reason));
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  if (!token) return <Navigate to="/login" replace />;
  const trackId = profile?.mainTrackId;

  return (
    <StudentLayout name={profile?.firstName ?? 'طالب'}>
      <h1>أهلاً بيك{profile ? `، ${profile.firstName}` : ''}</h1>
      <p>مكانك هنا تتابع تعلمك وتتواصل مع زمايلك وتكمل خطتك.</p>
      {error && <p role="alert">{error}</p>}

      <div className="grid-2">
        <section className="card">
          <h2>التراك بتاعك</h2>
          <span className="badge">التراك الحالي</span>
          <h3>{profile ? (profile.mainTrackName ?? 'لسه ما اخترتش تراك') : error ? 'غير متاح' : 'جاري التحميل...'}</h3>
          <Link className="btn-soft" to={trackId ? `/tracks/${trackId}` : '/tracks'}>عرض تفاصيل التراك ←</Link>
        </section>
        <section className="card">
          <h2>كمّل من حيث وقفت</h2>
          <span className="badge">{progress.stage}</span>
          <h3>{progress.step}</h3>
          <small>{progress.done} من {progress.total} خطوة مكتملة — {progress.percent}%</small>
          <div className="progress"><span style={{ width: `${progress.percent}%` }} /></div>
          <Link className="btn" to="/tracks">كمّل التعلم ←</Link>
        </section>
        <section className="card">
          <h2>Community – اتعلم مع زمايلك</h2>
          {groups.map((g) => (
            <div key={g.name} className="item">
              <div><strong>{g.name}</strong><p>{g.about}</p></div>
              <span className="badge">{g.members}</span>
            </div>
          ))}
          <Link className="btn-soft" to="/groups">عرض الكوميونيتي ←</Link>
        </section>
        <section className="card">
          <h2>آخر المحادثات</h2>
          {chats.map((c) => (
            <div key={c.name} className="item">
              <div><strong>{c.name}</strong><p>{c.text}</p></div>
              <small>{c.time}</small>
            </div>
          ))}
          <button type="button" className="btn-soft" disabled>فتح المحادثات ←</button>
        </section>
      </div>

      <h2>آخر نشاط ليك</h2>
      <section className="card">
        {activity.map((a) => (
          <div key={a.text} className="item"><span>{a.text}</span><small>{a.time}</small></div>
        ))}
      </section>
    </StudentLayout>
  );
}

export default Home;
