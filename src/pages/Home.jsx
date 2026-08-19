const instagram = "https://www.instagram.com/__mr____akhil___?igsh=MTJ6NmY5Y3F4czJ3dg==";

export default function Home() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content reveal">
        <p className="small-title">WELCOME TO MY PORTFOLIO</p>
        <h1>Hi, I'm <span>Akhil</span></h1>
        <h2>Diploma <span>Computer Science Engineer</span></h2>
        <p className="hero-description">
          I am Akhil from Shishila, a Computer Science Engineering graduate
          from Karnataka Government Polytechnic, Mangalore. I enjoy learning
          new technologies and building modern applications.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">View Projects →</a>
          <a href="#contact" className="secondary-btn">Contact Me</a>
        </div>
        <div className="social-links">
          <a href={instagram} target="_blank" rel="noreferrer">◎</a>
          <a href="mailto:akhilakhilshishila@gmail.com">@</a>
          <a href="tel:8762992273">☎</a>
        </div>
      </div>

      <div className="hero-card reveal">
        <div className="profile-circle"><div className="profile-initial">A</div></div>
        <div className="floating-card card-one">⚛ React</div>
        <div className="floating-card card-two">☕ Java</div>
        <div className="floating-card card-three">🐍 Python</div>
      </div>
      <div className="scroll-down">↓ &nbsp; Scroll to explore</div>
    </section>
  );
}
