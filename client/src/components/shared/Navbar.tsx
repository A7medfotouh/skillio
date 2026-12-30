import logo from "../../assets/skillio-logo.png";
import { useState } from "react";
import { Link } from "react-router";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="Skillio" />
        </Link>

        <nav
          className={`navbar-links ${menuOpen ? "active" : ""}`}
          aria-label="القائمة الرئيسية"
        >
          <Link to="/" className="active" onClick={closeMenu}>
            الرئيسية
          </Link>

          <a href="/#tracks" onClick={closeMenu}>
            التراكات
          </a>

          <a href="#how-we-work" onClick={closeMenu}>
            إزاي بنشتغل
          </a>

          <Link to="/Chooseyourtrack" onClick={closeMenu}>
            اختبار تحديد المسار
          </Link>
        </nav>

        <div className="navbar-actions">
          <Link to="/login" className="navbar-login" onClick={closeMenu}>
            سجّل دخولك
          </Link>

          <Link to="/signup" className="navbar-signup" onClick={closeMenu}>
            <span>↖</span>
            ابدأ دلوقتي
          </Link>
        </div>

        <button
          className="navbar-menu-button"
          type="button"
          aria-label="فتح أو إغلاق القائمة"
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

