
import { Link } from "react-router";
import Navbar from "../components/shared/Navbar";
import "./Howweworks.css";

const steps = [
  {
    number: "01",
    icon: "🎯",
    title: "Discover Your Interest",
    subtitle: "اكتشف شغفك",
    description:
      "ابدأ باكتشاف المجالات المختلفة في عالم التكنولوجيا، واعرف إيه المجال اللي يناسب اهتماماتك وأهدافك.",
    details: ["Explore tech fields", "Discover your interests", "Find your direction"],
  },
  {
    number: "02",
    icon: "🚀",
    title: "Choose Your Track",
    subtitle: "اختار التراك المناسب",
    description:
      "اختار المجال اللي حابب تتخصص فيه، سواء Web Development أو Mobile أو AI أو Data Science أو Cyber Security.",
    details: ["Web Development", "Mobile Development", "AI & Machine Learning"],
  },
  {
    number: "03",
    icon: "🗺️",
    title: "Follow Your Roadmap",
    subtitle: "امشي على خطة واضحة",
    description:
      "كل تراك ليه Roadmap منظمة بتوضحلك المهارات اللي محتاج تتعلمها، وترتيب الخطوات اللي هتمشي عليها من البداية للاحتراف.",
    details: ["Step-by-step learning", "Organized topics", "Clear learning goals"],
  },
  {
    number: "04",
    icon: "💻",
    title: "Learn & Practice",
    subtitle: "اتعلم وطبق بنفسك",
    description:
      "ابدأ تتعلم المفاهيم الأساسية، وطبق اللي اتعلمته من خلال التمارين والمشاريع العملية علشان تطور مهاراتك.",
    details: ["Learn new skills", "Practice what you learn", "Build real projects"],
  },
  {
    number: "05",
    icon: "🏆",
    title: "Build Your Future",
    subtitle: "جهز نفسك للمستقبل",
    description:
      "طور مستواك باستمرار، واجمع مشاريعك في Portfolio يعرض مهاراتك ويساعدك تكون مستعد لفرص العمل في المجال اللي اخترته.",
    details: ["Build your portfolio", "Track your progress", "Prepare for opportunities"],
  },
];

function HowWeWork() {
  return (
    <div className="how-page">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="how-hero">
          <div className="how-hero-glow" />

          <div className="how-hero-content">
            <span className="how-badge">
              YOUR JOURNEY STARTS HERE
            </span>

            <h1>
              How We <span>Work</span>
            </h1>

            <h2>إزاي بنشتغل في Skillio؟</h2>

            <p>
              مش لازم تكون عارف تبدأ منين أو تتعلم إيه.
              Skillio هتساعدك تكتشف المجال المناسب ليك،
              وتحدد طريقك، وتمشي خطوة بخطوة لحد ما تحقق هدفك.
            </p>

            <Link to="/tracks" className="how-primary-btn">
              اكتشف التراكات
              <span>↗</span>
            </Link>
          </div>

          <div className="how-hero-visual">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />

            <div className="hero-center">
              <span className="hero-center-icon">S</span>
              <strong>SKILLIO</strong>
              <small>LEARN. BUILD. GROW.</small>
            </div>

            <div className="hero-floating-card card-top">
              <span>🎯</span>
              <div>
                <strong>Discover</strong>
                <small>Find your path</small>
              </div>
            </div>

            <div className="hero-floating-card card-right">
              <span>💻</span>
              <div>
                <strong>Practice</strong>
                <small>Build your skills</small>
              </div>
            </div>

            <div className="hero-floating-card card-bottom">
              <span>🏆</span>
              <div>
                <strong>Achieve</strong>
                <small>Reach your goals</small>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="how-process" id="our-process">
          <div className="how-section-heading">
            <span className="how-badge">THE PROCESS</span>

            <h2>
              Your Journey, <span>Step by Step</span>
            </h2>

            <p>
              خمس خطوات بسيطة هتنقلك من مجرد شخص عنده شغف
              بالتكنولوجيا لشخص عنده مهارات ومشاريع حقيقية.
            </p>
          </div>

          <div className="how-steps">
            {steps.map((step, index) => (
              <div className="how-step" key={step.number}>
                <div className="how-step-number">
                  {step.number}
                </div>

                <div className="how-step-card">
                  <div className="how-step-icon">
                    {step.icon}
                  </div>

                  <span className="how-step-label">
                    STEP {step.number}
                  </span>

                  <h3>{step.title}</h3>

                  <h4>{step.subtitle}</h4>

                  <p>{step.description}</p>

                  <div className="how-step-details">
                    {step.details.map((detail) => (
                      <span key={detail}>
                        <span className="detail-check">✓</span>
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>

                {index !== steps.length - 1 && (
                  <div className="how-step-connector">
                    <span>↓</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Why Skillio Section */}
        <section className="how-benefits">
          <div className="how-section-heading">
            <span className="how-badge">WHY SKILLIO?</span>

            <h2>
              Why Choose <span>Skillio?</span>
            </h2>

            <p>
              إحنا مش بنعرضلك معلومات وبس، إحنا بنساعدك
              تعرف تتعلم إيه وتبدأ منين.
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <span>🧭</span>
              <h3>Clear Direction</h3>
              <p>
                تعرف المجال المناسب ليك وتمشي في طريق واضح
                بدل ما تتشتت بين مصادر التعلم المختلفة.
              </p>
            </div>

            <div className="benefit-card">
              <span>📚</span>
              <h3>Organized Learning</h3>
              <p>
                Roadmaps منظمة بتساعدك تتعلم المهارات
                بالترتيب الصحيح.
              </p>
            </div>

            <div className="benefit-card">
              <span>⚡</span>
              <h3>Practical Experience</h3>
              <p>
                ركز على التطبيق العملي وبناء مشاريع
                تساعدك تفهم اللي بتتعلمه.
              </p>
            </div>

            <div className="benefit-card">
              <span>🌱</span>
              <h3>Continuous Growth</h3>
              <p>
                طور مهاراتك باستمرار وتابع تقدمك
                في رحلتك التعليمية.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="how-cta">
          <div className="how-cta-glow" />

          <div className="how-cta-content">
            <span className="how-badge">
              YOUR FUTURE STARTS NOW
            </span>

            <h2>
              Ready to Start Your <span>Journey?</span>
            </h2>

            <p>
              كل رحلة كبيرة بتبدأ بخطوة صغيرة.
              اختار التراك بتاعك وابدأ رحلتك مع Skillio النهارده.
            </p>

            <Link to="/tracks" className="how-primary-btn">
              Start Your Journey
              <span>↗</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HowWeWork;
