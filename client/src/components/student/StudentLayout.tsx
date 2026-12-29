import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import './student.css';

const links = [
  ['/home', '⌂ الرئيسية'],
  ['/tracks', '⇄ خطة التعلم'],
  ['/groups', '👥 Community'],
  ['/profile', '👤 البروفايل'],
];

function StudentLayout({ name, children }: { name: string; children: ReactNode }) {
  const { logout } = useAuth();

  return (
    <div className="student" dir="rtl">
      <aside className="sidebar">
        <Link to="/" className="sidebar-logo">Skillio</Link>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
        </nav>
        <div className="sidebar-user">
          <span className="avatar">{name.charAt(0)}</span>
          <span>{name}</span>
          <button type="button" className="btn-link" onClick={logout}>تسجيل الخروج</button>
        </div>
      </aside>
      <main className="student-main">{children}</main>
    </div>
  );
}

export default StudentLayout;
