function Strengths() {
  const strengths = [
    "Problem Solving",
    "Quick Learner",
    "Team Player",
    "Good Communication",
    "Adaptability"
  ];

  return (
    <section className="section">
      <h2>Personal Strengths</h2>

      <div className="strengths">
        {strengths.map((strength, index) => (
          <div className="strength" key={index}>
            ✓ {strength}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Strengths;