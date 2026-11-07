import { Link } from "react-router";
import heroImage from "../../assets/hero.png";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="hero-container">
        {/* النص والأزرار */}
        <div className="hero-content">
          <h1 className="hero-title">
            عارف <span>تراكك؟</span>
            <br />
            ولا لسه محتار؟
          </h1>

          <p className="hero-description">
            اختار تراكك، أو جاوب كام سؤال ونرشحلك الأنسب. وبعدها امشي على
            roadmap واضحة، وذاكر مع زمايلك.
          </p>

          <div className="hero-actions">
            <Link to="/signup" className="hero-primary-button">
              سجّل دلوقتي
              <span className="button-arrow">↖</span>
            </Link>

            <Link to="/tracks" className="hero-secondary-button">
              شوف التراكات
            </Link>
          </div>
        </div>

        {/* الصورة والكروت العائمة */}
        <div className="hero-visual">
          <div className="hero-image-glow" />

          <div className="hero-image-frame">
            <img
              src={heroImage}
              alt="لابتوب عليه كود برمجي"
              className="hero-image"
            />
            <div className="hero-image-overlay" />
          </div>

          {/* Code card */}
          <div className="floating-card code-card">
            <div className="code-card-header">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="code-file-name">app.js</span>
            </div>

            <pre dir="ltr">
              <code>
                <span className="code-purple">const</span> student = {"{"}
                {"\n"}  <span className="code-blue">track</span>:{" "}
                <span className="code-green">"Web Dev"</span>,
                {"\n"}  <span className="code-blue">ready</span>:{" "}
                <span className="code-orange">true</span>,
                {"\n"}
                {"}"};
                {"\n"}
                <span className="code-purple">learn</span>(student);
              </code>
            </pre>
          </div>

          {/* Roadmap card */}
          <div className="floating-card roadmap-card">
            <div className="floating-card-heading">
              <span>خطة التعلّم</span>
              <span className="roadmap-icon">⌁</span>
            </div>

            <div className="roadmap-item completed">
              <span className="roadmap-dot" />
              <span>HTML &amp; Semantic</span>
            </div>

            <div className="roadmap-line" />

            <div className="roadmap-item current">
              <span className="roadmap-dot" />
              <span>CSS Modern Layouts</span>
            </div>

            <div className="roadmap-line" />

            <div className="roadmap-item upcoming">
              <span className="roadmap-dot" />
              <span>JavaScript ES6+</span>
            </div>
          </div>

          {/* Group chat card */}
          <div className="floating-card chat-card">
            <div className="chat-card-title">جروب المذاكرة</div>

            <div className="chat-message">
              هنذاكر React بكرة؟
            </div>

            <div className="chat-file">
              <span>▤</span>
              notes.pdf
            </div>
          </div>

          {/* Git card */}
          <div className="floating-card git-card">
            <div className="git-card-header">
              <span className="git-icon">⑂</span>
              <span>git log --graph</span>
            </div>

            <div className="git-row">
              <span className="git-dot green-dot" />
              <strong>main:</strong>
              <span>init project</span>
            </div>

            <div className="git-row git-nested">
              <span className="git-dot purple-dot" />
              <strong>feat:</strong>
              <span>add auth flow</span>
            </div>

            <div className="git-row">
              <span className="git-dot green-dot" />
              <strong>main:</strong>
              <span>merge PR #12</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero; 
