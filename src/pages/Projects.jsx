const projects = [
  ["01", "💻", "Web Development", "Modern and responsive websites built using HTML, CSS, JavaScript and React.", ["React", "HTML", "CSS"]],
  ["02", "🐍", "Python Project", "Python-based application demonstrating programming, problem-solving and logical thinking.", ["Python", "Logic", "Programming"]],
  ["03", "🗄️", "Database Project", "Database-based application using SQL to store, manage and retrieve information efficiently.", ["SQL", "Database", "C++"]]
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-heading reveal"><p>MY WORK</p><h2>Featured <span>Projects</span></h2></div>
      <div className="project-grid">
        {projects.map(([num, icon, title, desc, tags]) => (
          <div className="project-card reveal" key={num}>
            <div className="project-number">{num}</div>
            <div className="project-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
            <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <div className="project-status"><span /> Coming Soon</div>
          </div>
        ))}
      </div>
      <p className="project-note reveal">More projects will be added soon.</p>
    </section>
  );
}
