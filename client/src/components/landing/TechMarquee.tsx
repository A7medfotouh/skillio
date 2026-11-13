import "./TechMarquee.css";

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "SQL",
  "Git",
  "GitHub",
  "Flutter",
];

function TechMarquee() {
  return (
    <section className="tech-marquee">
      <div className="tech-marquee-track">
        {[...technologies, ...technologies].map((tech, index) => (
          <span className="tech-pill" key={`${tech}-${index}`}>
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}

export default TechMarquee;