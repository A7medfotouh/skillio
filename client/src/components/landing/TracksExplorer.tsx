
import { useState } from "react";
import "./TracksExplorer.css";

const tracks = [
  {
    id: "web",
    name: "Web Development",
    description: "تطوير واجهات وتطبيقات الويب الحديثة",
    icon: "⌘",
    overview:
      "بتبني مواقع وتطبيقات ويب تفاعلية، من تصميم واجهات المستخدم وتجربته لحد السيرفر والداتا وإدارة قواعد البيانات بأعلى كفاءة وأمان.",
    skills: [
      "HTML / CSS",
      "JavaScript",
      "React",
      "Node.js",
      "SQL & PostgreSQL",
    ],
    roadmap: [
      {
        title: "الأساسيات",
        description: "Semantic Web & Git",
        progress: "progress-full",
      },
      {
        title: "بناء الواجهات",
        description: "React & Tailwind",
        progress: "progress-two",
      },
      {
        title: "ربط السيرفر",
        description: "REST APIs & Auth",
        progress: "progress-one",
      },
    ],
  },

  {
    id: "mobile",
    name: "Mobile Development",
    description: "تطبيقات Flutter و iOS و Android",
    icon: "▣",
    overview:
      "بتتعلم إزاي تطور تطبيقات موبايل تشتغل على Android و iOS، بداية من تصميم واجهات المستخدم وتجربة الاستخدام، لحد ربط التطبيقات بقواعد البيانات والـ APIs ونشر التطبيقات.",
    skills: [
      "Dart",
      "Flutter",
      "Widgets & UI Design",
      "Firebase",
      "REST APIs",
      "State Management",
      "App Deployment",
    ],
    roadmap: [
      {
        title: "الأساسيات",
        description: "Dart & Programming Basics",
        progress: "progress-full",
      },
      {
        title: "بناء التطبيقات",
        description: "Flutter & UI Widgets",
        progress: "progress-two",
      },
      {
        title: "ربط التطبيقات",
        description: "Firebase & REST APIs",
        progress: "progress-one",
      },
    ],
  },

  {
    id: "ai",
    name: "AI & Machine Learning",
    description: "نماذج الذكاء التوليدي وتعلم الآلة",
    icon: "✳",
    overview:
      "بتتعلم إزاي تخلي الكمبيوتر يحلل البيانات ويتعلم منها ويتخذ قرارات ذكية. هتشتغل على بناء نماذج الذكاء الاصطناعي، وتطبيق خوارزميات Machine Learning وDeep Learning، والتعامل مع تطبيقات الذكاء التوليدي.",
    skills: [
      "Python",
      "NumPy & Pandas",
      "Mathematics & Statistics",
      "Machine Learning",
      "Scikit-learn",
      "Deep Learning",
      "TensorFlow / PyTorch",
      "Generative AI",
    ],
    roadmap: [
      {
        title: "الأساسيات",
        description: "Python & Mathematics",
        progress: "progress-full",
      },
      {
        title: "تعلم الآلة",
        description: "ML Algorithms & Scikit-learn",
        progress: "progress-two",
      },
      {
        title: "الذكاء الاصطناعي",
        description: "Deep Learning & Neural Networks",
        progress: "progress-one",
      },
    ],
  },

  {
    id: "data",
    name: "Data Science",
    description: "تحليل البيانات الكبيرة والـ Dashboards",
    icon: "▥",
    overview:
      "بتتعلم إزاي تجمع البيانات وتنظمها وتحللها علشان تستخرج منها معلومات تساعد في اتخاذ القرارات. هتشتغل على تحليل مجموعات بيانات حقيقية، واكتشاف الأنماط، وإنشاء تقارير وDashboards لعرض النتائج بطريقة واضحة.",
    skills: [
      "Python",
      "SQL",
      "NumPy",
      "Pandas",
      "Statistics",
      "Data Cleaning",
      "Power BI",
      "Data Visualization",
      "Matplotlib & Seaborn",
    ],
    roadmap: [
      {
        title: "الأساسيات",
        description: "Python & Statistics",
        progress: "progress-full",
      },
      {
        title: "تحليل البيانات",
        description: "Pandas & SQL",
        progress: "progress-two",
      },
      {
        title: "عرض البيانات",
        description: "Power BI & Visualization",
        progress: "progress-one",
      },
    ],
  },

  {
    id: "cyber",
    name: "Cyber Security",
    description: "أمن المعلومات واختبار الاختراق",
    icon: "⬡",
    overview:
      "بتتعلم إزاي تحمي الأنظمة والشبكات والتطبيقات من الهجمات الإلكترونية. هتدرس أساسيات أمن المعلومات، وتحليل الثغرات، وتأمين الشبكات، ومبادئ Ethical Hacking واختبار أمان الأنظمة داخل بيئات تدريبية مصرح بها.",
    skills: [
      "Networking Basics",
      "Linux",
      "Operating Systems",
      "Network Security",
      "Cryptography",
      "Web Security",
      "Ethical Hacking",
      "Security Analysis",
      "Incident Response",
    ],
    roadmap: [
      {
        title: "الأساسيات",
        description: "Networking & Linux",
        progress: "progress-full",
      },
      {
        title: "أمن الشبكات",
        description: "Network & Web Security",
        progress: "progress-two",
      },
      {
        title: "الأمن السيبراني",
        description: "Ethical Hacking & Analysis",
        progress: "progress-one",
      },
    ],
  },
];

function TracksExplorer() {
  const [activeTrack, setActiveTrack] = useState("web");

  const selectedTrack = tracks.find(
    (track) => track.id === activeTrack
  )!;

  return (
    <section className="tracks-section" id="tracks">
      <div className="tracks-glow" />

      <div className="tracks-container">
        <div className="tracks-heading">
          <h2>التراكات</h2>
          <p>
            دوس على أي تراك وشوف هتشتغل على إيه وهتتعلم إيه فيه.
          </p>
        </div>

        <div className="tracks-layout">

          {/* قائمة التراكات */}
          <div className="tracks-list">
            {tracks.map((track) => (
              <button
                type="button"
                key={track.id}
                className={`track-option ${
                  activeTrack === track.id ? "active" : ""
                }`}
                onClick={() => setActiveTrack(track.id)}
                aria-pressed={activeTrack === track.id}
              >
                <div className="track-option-content">
                  <div className="track-icon">
                    {track.icon}
                  </div>

                  <div className="track-option-text">
                    <h3>{track.name}</h3>
                    <p>{track.description}</p>
                  </div>
                </div>

                <span className="track-arrow">↖</span>
              </button>
            ))}
          </div>

          {/* تفاصيل التراك */}
          <div className="track-preview">

            <div className="track-terminal">

              <div className="terminal-header" dir="ltr">
                <div className="terminal-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <span>bash / terminal</span>
              </div>

              <div className="track-overview">

                <span className="overview-label">
                  Full Career Overview
                </span>

                <h3>{selectedTrack.name}</h3>

                <div className="overview-description">
                  <h4>هتشتغل على إيه؟</h4>

                  <p>
                    {selectedTrack.overview}
                  </p>
                </div>

                <div className="track-skills">
                  <h4>هتتعلم:</h4>

                  <div className="skill-chips">
                    {selectedTrack.skills.map((skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Roadmap */}
            <div className="track-roadmap">

              <div className="roadmap-heading">
                <h4>أول 3 خطوات في الـ roadmap:</h4>
                <span>Step 1 to 3</span>
              </div>

              <div className="roadmap-steps">

                {selectedTrack.roadmap.map((step, index) => (
                  <div className="roadmap-step" key={step.title}>

                    <span className="step-number">
                      0{index + 1}
                    </span>

                    <h5>{step.title}</h5>

                    <p>{step.description}</p>

                    <div className="step-progress">
                      <span className={step.progress} />
                    </div>

                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default TracksExplorer;
