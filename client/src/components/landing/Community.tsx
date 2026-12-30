import { Link } from "react-router";
import "./Community.css";

const messages = [
  ["كريم سامي", "حد جرب يستخدم useEffect مع API call؟"],
  ["ندى خالد", "أيوه اتفضل الفايل ده فيه ملخص سريع 👇"],
  ["طارق حسن", "تسلمي يا ندى، الفايل واضح جداً! 🙌"],
];

function Community() {
  return (
    <section className="community" id="community">
      <div className="community-container">
        <h2>مش لوحدك</h2>
        <p className="community-intro">اعمل جروب مذاكرة، أو دوّر على زمايل لبروجكت التخرج أو تدريب الصيف.</p>

        <div className="community-grid">
          <article className="community-card">
            <div className="community-row">
              <span className="community-tag">مذاكرة</span>
              <small>Web Dev</small>
            </div>
            <h3>جروب React للمبتدئين</h3>
            <p>بنتقابل أونلاين يومين في الأسبوع نراجع الـ components والـ state سوا.</p>
            <div className="community-row community-bottom">
              <span className="community-avatars"><b>ي.أ</b><b>م.ك</b><b>س.</b></span>
              <small>4 من 20 طالب</small>
            </div>
            <Link to="/login" className="community-btn">اطلب الانضمام ↖</Link>
          </article>

          <article className="community-card">
            <div className="community-row">
              <span className="community-tag warm">بروجكت</span>
              <small>Full-Stack</small>
            </div>
            <h3>تيم بروجكت: متجر إلكتروني</h3>
            <p>شغالين على E-commerce portfolio project ومحتاجين أعضاء مخلصين.</p>
            <p>المطلوب: <span className="community-tag">React</span> <span className="community-tag">Node.js</span></p>
            <div className="community-row community-bottom">
              <span>🟢 فاضل 3 أماكن</span>
              <small>3 من 6</small>
            </div>
            <Link to="/login" className="community-btn light">عرض تفاصيل البروجكت</Link>
          </article>

          <article className="community-card">
            <div className="community-row">
              <strong>🟢 شات الجروب (مباشر)</strong>
              <small>3 متصلين الآن</small>
            </div>
            {messages.map(([name, text]) => (
              <div className="community-message" key={name}>
                <b>{name}</b>
                <p>{text}</p>
                {name === "ندى خالد" && <span className="community-tag">notes.pdf</span>}
              </div>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}

export default Community;