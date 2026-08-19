export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading reveal">
        <p>GET TO KNOW ME</p><h2>About <span>Me</span></h2>
      </div>
      <div className="about-grid">
        <div className="about-text reveal">
          <h3>Passionate about <span>Technology</span></h3>
          <p>I am Akhil, from Shishila. I graduated with a Diploma in Computer Science Engineering from Karnataka Government Polytechnic, Mangalore.</p>
          <p>I have an interest in software development and enjoy working with programming languages and modern web technologies. I am continuously improving my technical skills.</p>
          <div className="education-box">
            <div className="education-icon">🎓</div>
            <div>
              <small>EDUCATION</small>
              <h4>Diploma in Computer Science Engineering</h4>
              <p>Karnataka Government Polytechnic, Mangalore</p>
            </div>
          </div>
        </div>
        <div className="about-stats reveal">
          <div className="stat-card"><strong>06</strong><span>Technical Skills</span></div>
          <div className="stat-card"><strong>CSE</strong><span>Diploma Graduate</span></div>
          <div className="stat-card"><strong>∞</strong><span>Learning Mindset</span></div>
          <div className="stat-card"><strong>🚀</strong><span>Future Goals</span></div>
        </div>
      </div>
    </section>
  );
}
