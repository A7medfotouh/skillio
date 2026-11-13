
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

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src="/Skillio logo.png" alt="Skillio" />
        </Link>

        {/* Navigation Links */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" className="active" onClick={closeMenu}>
            الرئيسية
          </Link>

          <Link to="/tracks" onClick={closeMenu}>
            التراكات
          </Link>

          <a href="#how-it-works" onClick={closeMenu}>
            إزاي بنشتغل
          </a>

          <a href="#faq" onClick={closeMenu}>
            الأسئلة
          </a>
        </nav>

        {/* Login & Signup */}
        <div className="navbar-actions">
          <Link to="/login" className="navbar-login" onClick={closeMenu}>
            سجّل دخولك
          </Link>

          <Link to="/signup" className="navbar-signup" onClick={closeMenu}>
            <span>↖</span>
            ابدأ دلوقتي
          </Link>
        </div>

        {/* Mobile Menu Button */}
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
