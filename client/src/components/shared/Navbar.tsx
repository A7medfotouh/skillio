
import { useState } from "react";
import { Link } from "react-router";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">S</span>
          <span>Skillio</span>
        </Link>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>الرئيسية</Link>
          <Link to="/tracks" onClick={closeMenu}>التراكات</Link>
         <Link to="/Howweworks" onClick={closeMenu}> إزاي بنشتغل؟</Link>
          <Link to="/groups" onClick={closeMenu}>المجتمع</Link>
          <Link to="/chooseyourtrack" onClick={closeMenu}>اختبر شغفك</Link>

        </nav>

        <div className="navbar-actions">
          <Link to="/login" className="navbar-login">
            تسجيل الدخول
          </Link>

          <Link to="/signup" className="navbar-signup">
            ابدأ دلوقتي
          </Link>
        </div>

        <button
          className="navbar-menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
