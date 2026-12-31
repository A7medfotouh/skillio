import "./About.css";
import Particles from "./Particles";

const links = [
  "M320 180 C375 140 415 95 472 74",
  "M320 180 C260 142 215 102 162 84",
  "M320 180 C392 178 445 182 504 188",
  "M320 180 C245 185 188 192 128 196",
  "M320 180 C372 224 412 258 464 286",
  "M320 180 C262 225 222 260 174 288",
];

const nodes = [
  [472, 74], [162, 84], [504, 188], [128, 196], [464, 286], [174, 288],
];

const labels = [
  { text: "Backend Development", x: 490, y: 52, type: "big" },
  { text: "Frontend Development", x: 145, y: 62, type: "accent" },
  { text: "AI & Machine Learning", x: 522, y: 166, type: "big accent" },
  { text: "Mobile Development", x: 100, y: 176, type: "" },
  { text: "Data Analysis", x: 505, y: 314, type: "muted" },
  { text: "Cybersecurity", x: 160, y: 320, type: "big" },
];

function About() {
  return (
    <section className="about" id="about">
      <Particles />
      <div className="about-container">
        <div>
          <h2>إيه هي Skillio؟</h2>
          <div className="about-underline" />
          <p>
            Skillio منصة تعليمية لطلاب حاسبات ومعلومات، بتجمعلك التراكات
            المختلفة والمهارات المطلوبة لكل تراك، مع Roadmaps منظمة تساعدك
            تفهم مراحل التعلم وتعرف إيه اللي محتاج تتعلمه وتطبقه.
          </p>
        </div>

        <svg viewBox="0 0 640 360" direction="ltr" aria-hidden="true">
          <circle cx="320" cy="180" r="56" className="about-ring dashed" />
          <circle cx="320" cy="180" r="112" className="about-ring" />
          {links.map((d) => <path key={d} d={d} className="about-link" />)}
          <path d="M472 74 Q510 130 504 188" className="about-ring dashed" />
          <path d="M162 84 Q130 140 128 196" className="about-ring dashed" />
          <circle cx="320" cy="180" r="18" className="about-halo" />
          <circle cx="320" cy="180" r="8" className="about-dot" />
          {nodes.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="9" className="about-halo" />
              <circle cx={x} cy={y} r="4.5" className="about-dot" />
            </g>
          ))}
          {labels.map((label) => (
            <text key={label.text} x={label.x} y={label.y} textAnchor="middle" className={label.type}>
              {label.text}
            </text>
          ))}
        </svg>
      </div>
    </section>
  );
}

export default About;
