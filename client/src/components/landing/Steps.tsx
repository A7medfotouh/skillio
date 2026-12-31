import { Fragment } from "react";
import "./Steps.css";

const steps = [
  { number: "01", icon: "◎", title: "اكتشف التراك المناسب", text: "جاوب على أسئلة تساعدك تستكشف المجالات الأقرب لاهتماماتك." },
  { number: "02", icon: "☰", title: "اعرف المهارات المطلوبة", text: "اكتشف المهارات الأساسية والمهارات الإضافية المطلوبة لكل تراك." },
  { number: "03", icon: "↗", title: "ابدأ خطة التعلم", text: "استكشف Roadmap منظمة فيها مراحل وخطوات واضحة." },
];

function Steps() {
  return (
    <section className="steps" id="how-we-work">
      <div className="steps-container">
        <span className="steps-label">رحلتك في Skillio</span>
        <h2>ابدأ بخطوات بسيطة</h2>

        <div className="steps-flow">
          {steps.map((step, index) => (
            <Fragment key={step.number}>
              {index > 0 && <span className="steps-arrow">←</span>}
              <div className="step-card">
                <div className="step-top">
                  <span className="step-icon">{step.icon}</span>
                  <span className="step-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Steps;