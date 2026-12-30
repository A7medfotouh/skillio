import { Link } from "react-router";
import "./Tracks.css";

const tracks = [
  ["▤", "Backend Development", "بناء الأنظمة الخلفية وقواعد البيانات والـ APIs."],
  ["◍", "Frontend Development", "تطوير واجهات المستخدم وتجربة الويب التفاعلية."],
  ["❖", "Full Stack Development", "الجمع بين الواجهات الأمامية والأنظمة الخلفية."],
  ["▯", "Mobile Development", "تطوير تطبيقات الهواتف لأنظمة Android و iOS."],
  ["▥", "Data Analysis", "تحليل البيانات واستخراج الرؤى والتقارير."],
  ["✳", "AI & Machine Learning", "بناء نماذج الذكاء الاصطناعي وتعلم الآلة."],
  ["⬡", "Cybersecurity", "حماية الأنظمة والشبكات والبيانات من الثغرات."],
  ["☁", "Cloud Computing", "إدارة وتشغيل التطبيقات على المنصات السحابية."],
  ["⇄", "DevOps Engineering", "أتمتة عمليات التطوير والنشر والتشغيل."],
  ["⚙", "System Administration", "إدارة الخوادم والشبكات وأنظمة التشغيل."],
  ["✎", "UI/UX Design", "تصميم تجربة المستخدم وواجهات التطبيقات."],
];

function Tracks() {
  return (
    <section className="explore" id="tracks">
      <div className="explore-container">
        <h2>اكتشف التراكات</h2>
        <p>اتعرف على مجالات التكنولوجيا المختلفة واختار المجال اللي حابب تبدأ فيه.</p>

        <div className="explore-grid">
          {tracks.map(([icon, name, text]) => (
            <Link to="/login" className="explore-card" key={name}>
              <span className="explore-icon">{icon}</span>
              <span>
                <strong dir="ltr">{name}</strong>
                <small>{text}</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tracks;