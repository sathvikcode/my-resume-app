function Certifications() {
  const certifications = [
    "Java Programming Certification",
    "Web Development Certification",
    "Cloud Computing Fundamentals",
    "Cybersecurity Virtual Internship"
  ];

  return (
    <section className="section">
      <h2>Certifications</h2>

      <ul className="certifications">
        {certifications.map((certification, index) => (
          <li key={index}>{certification}</li>
        ))}
      </ul>
    </section>
  );
}

export default Certifications;