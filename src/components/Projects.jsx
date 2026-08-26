function Projects() {
  const projects = [
    {
      title: "Flashcard Study Web Application",
      description:
        "A web application that helps users create, manage, and study flashcards using an interactive interface.",
      technologies: "React.js, Node.js, Express.js, MongoDB"
    },
    {
      title: "Event Registration System",
      description:
        "A web application that allows users to view events, register for events, and manage registration details.",
      technologies: "HTML, CSS, JavaScript, Python Flask, SQLite"
    }
  ];

  return (
    <section className="section">
      <h2>Projects</h2>

      <div className="projects">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p>
              <strong>Technologies:</strong> {project.technologies}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;