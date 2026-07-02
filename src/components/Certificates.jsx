function Certificates() {
  const certificates = [
    {
      icon: "☁️",
      title: "Cloud Study Jam 2024",
      issuer: "Google",
    },
    {
      icon: "🤖",
      title: "Machine Learning",
      issuer: "MathWorks",
    },
    {
      icon: "☕",
      title: "Spring Boot & MySQL",
      issuer: "SkillForge",
    },
  ];

  return (
    <section className="certificates" id="certificates">
      <h2>Certifications</h2>

      <div className="certificate-grid">
        {certificates.map((cert, index) => (
          <div className="certificate-card" key={index}>
            <h3>
              {cert.icon} {cert.title}
            </h3>

            <p>{cert.issuer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;