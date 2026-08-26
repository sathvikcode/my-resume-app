function Skills() {
  const skills = [
    "Java",
    "Python",
    "React.js",
    "JavaScript",
    "HTML5",
    "CSS3",
    "MySQL",
    "Git & GitHub"
  ];

  return (
    <section className="section">
      <h2>Technical Skills</h2>

      <div className="skills">
        {skills.map((skill, index) => (
          <span className="skill" key={index}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;