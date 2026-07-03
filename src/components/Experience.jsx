
import experienceBg from "../assets/experience-bg.png";
function Experience() {
  const experiences = [
    {
      year: "Jan 2026 - Present",
      role: "Backend Developer Intern",
      company: "BudgetAppStudio, Coimbatore",
      desc: "Developed backend functionalities using PHP and MySQL, including database integration, CRUD operations and server-side logic for web applications.",
    },

    {
      year: "Jun 2025 - Jul 2025",
      role: "Spring Boot & MySQL Intern",
      company: "SkillForge E-Learning Solutions Pvt Ltd, Bangalore",
      desc: "Built REST APIs, CRUD operations and backend logic using Spring Boot and MySQL with database integration.",
    },

    {
      year: "Jul 2024 - Aug 2024",
      role: "AI & Cloud Intern",
      company: "Object Automation System Solutions Pvt Ltd, Chennai",
      desc: "Worked on AI project lifecycle, Azure ML Studio, data preprocessing and ML model deployment using Microsoft Azure.",
    },
  ];

  return (
<section
  id="experience"
  className="experience"
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(0,0,0,0.60),
        rgba(0,0,0,0.60)
      ),
      url(${experienceBg})
    `,
  }}
>
      <h2>Internships & Experience</h2>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-year">{exp.year}</div>

            <div className="timeline-content">
              <h3>{exp.role}</h3>
              <h4>{exp.company}</h4>
              <p>{exp.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;