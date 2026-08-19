const instagram = "https://www.instagram.com/__mr____akhil___?igsh=MTJ6NmY5Y3F4czJ3dg==";

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-heading reveal"><p>LET'S CONNECT</p><h2>Contact <span>Me</span></h2></div>
      <div className="contact-grid">
        <a href="tel:8762992273" className="contact-card reveal"><div className="contact-icon">☎</div><div><small>PHONE</small><h3>8762992273</h3></div><span className="arrow">↗</span></a>
        <a href="mailto:akhilakhilshishila@gmail.com" className="contact-card reveal"><div className="contact-icon">@</div><div><small>EMAIL</small><h3>akhilakhilshishila@gmail.com</h3></div><span className="arrow">↗</span></a>
        <div className="contact-card reveal"><div className="contact-icon">⌖</div><div><small>LOCATION</small><h3>KPT, Mangalore</h3></div></div>
        <a href={instagram} target="_blank" rel="noreferrer" className="contact-card reveal"><div className="contact-icon">◎</div><div><small>INSTAGRAM</small><h3>@__mr____akhil___</h3></div><span className="arrow">↗</span></a>
      </div>
      <div className="contact-message reveal">
        <h3>Have a project in mind?</h3>
        <p>Feel free to reach out. I'm always open to learning, collaborating and exploring new opportunities.</p>
        <a href="mailto:akhilakhilshishila@gmail.com" className="primary-btn">Say Hello →</a>
      </div>
    </section>
  );
}
