import { Link } from "react-router";

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>الصفحة غير موجودة</h2>
        <p>عذرًا، الصفحة التي تبحث عنها غير متاحة.</p>
        <Link to="/" className="not-found-button">
          العودة إلى الصفحة الرئيسية
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
