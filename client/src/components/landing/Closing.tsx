import logo from "../../assets/skillio-logo.png";
import { Link } from "react-router";
import "./Closing.css";

function Closing() {
  return (
    <>
      <section className="closing" id="cta">
        <div className="closing-box">
          <div>
            <h2>جاهز تبدأ؟</h2>
            <p>ابدأ تعرف التراك المناسب ليك وخد أول خطوة في طريق تعلمك.</p>
          </div>
          <Link to="/signup" className="closing-btn">أنشئ حسابك</Link>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <img src={logo} alt="Skillio" />
            <nav>
              <Link to="/#hero">الرئيسية</Link>
              <Link to="/#about">عن Skillio</Link>
              <Link to="/#how-we-work">إزاي بنشتغل</Link>
              <Link to="/#tracks">التراكات</Link>
              <Link to="/login">دخول</Link>
            </nav>
          </div>
          <p>© 2026 Skillio. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </>
  );
}

export default Closing;