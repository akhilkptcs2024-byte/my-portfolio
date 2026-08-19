const skills = [
  ["React", 85], ["Java", 80], ["Python", 85],
  ["HTML", 90], ["C++", 75], ["SQL", 80]
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-heading reveal"><p>WHAT I KNOW</p><h2>My <span>Skills</span></h2></div>
      <div className="skills-container">
        {skills.map(([name, level]) => (
          <div className="skill-card reveal" key={name}>
            <div className="skill-top">
              <div className="skill-name"><span className="skill-icon">{name[0]}</span><h3>{name}</h3></div>
              <span className="percentage">{level}%</span>
            </div>
            <div className="progress"><div className="progress-bar" style={{ width: `${level}%` }} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}
