import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { profileService } from '../services/profile.service';
import type { StudentProfile } from '../types/profile.types';
import './Home.css';

function Home() {
  const { token, logout } = useAuth();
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
      .catch(() => {
        if (!ignore) setError('تعذر تحميل البيانات.');
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  if (!token) return <Navigate to="/login" replace />;
  if (!profile) return <main className="home container">{error || 'جاري التحميل...'}</main>;

  return (
    <main className="home container">
      <h1>أهلاً بيك، {profile.firstName}</h1>
      <p>مكانك هنا تتابع تعلمك وتتواصل مع زمايلك.</p>
      <div className="home-grid">
        <section className="home-card">
          <h2>التراك بتاعك</h2>
          <p>{profile.mainTrackName ?? 'لسه ما اخترتش تراك.'}</p>
          <Link to={profile.mainTrackId ? `/tracks/${profile.mainTrackId}` : '/profile'}>
            {profile.mainTrackId ? 'عرض تفاصيل التراك' : 'اكتشف التراكات'}
          </Link>
        </section>
        <section className="home-card">
          <h2>اتعلم مع زمايلك</h2>
          <p>شوف الجروبات وانضم للمناسب ليك.</p>
          <Link to="/groups">عرض الكوميونيتي</Link>
        </section>
        <section className="home-card">
          <h2>البروفايل</h2>
          <p>حدّث بياناتك ومهاراتك.</p>
          <Link to="/profile">فتح البروفايل</Link>
        </section>
      </div>
      <button type="button" onClick={logout}>تسجيل الخروج</button>
    </main>
  );
}

export default Home;
