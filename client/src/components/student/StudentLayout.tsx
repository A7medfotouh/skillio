import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import logo from '../../assets/skillio-logo.png';
import Icon, { type IconName } from './Icon';
import './student.css';

const links: [string, IconName, string][] = [
  ['/home', 'home', 'الرئيسية'],
  ['/tracks', 'path', 'خطة التعلم'],
  ['/groups', 'users', 'Community'],
  ['/profile', 'user', 'البروفايل'],
];

function StudentLayout({ name, children }: { name: string; children: ReactNode }) {
  const { logout } = useAuth();

  return (
    <div className="student" dir="rtl">
      <aside className="sidebar">
        <Link to="/" className="sidebar-logo"><img src={logo} alt="Skillio" width={94} height={35} /></Link>
        <nav aria-label="القائمة الرئيسية">
          {links.map(([to, icon, label]) => (
            <NavLink key={to} to={to}><Icon name={icon} />{label}</NavLink>
          ))}
        </nav>
        <div className="sidebar-user">
          <span className="avatar">{name.charAt(0)}</span>
          <span>{name}</span>
          <button type="button" className="btn-link" onClick={logout}><Icon name="logout" /> تسجيل الخروج</button>
        </div>
      </aside>
      <main className="student-main">{children}</main>
    </div>
  );
}

export default StudentLayout;
