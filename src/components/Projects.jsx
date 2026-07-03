
import projectsBg from "../assets/featured-projects-bg.png";
import { FaGithub } from "react-icons/fa";
function Projects() {
  const projects = [
    {
      icon: "🤖",
      title: "Privacy Enhanced Facial Recognition",
      description:
        "AI-powered facial recognition system using FaceNet and CNN with selective unlearning techniques to improve privacy protection while maintaining recognition accuracy.",
      tech: ["Python", "FaceNet", "CNN", "Machine Learning"],
      github:
        "https://github.com/krishnavenid2005/-Real-Time-Facial-Emotion-Recognition-System-",
    },
    {
      icon: "📦",
      title: "Inventory Management System",
      description:
        "Laravel-based inventory management platform with authentication, product tracking, stock monitoring and dashboard analytics.",
      tech: ["PHP", "Laravel", "MySQL"],
      github: "https://github.com/krishnavenid2005/inventory-management-system",
    },

    {
      icon: "🎓",
      title: "Placement Eligibility Management System",
      description:
        "College placement portal for managing student records, company requirements and eligibility filtering with dynamic dashboards.",
      tech: ["Laravel", "MySQL"],
    },

    {
      icon: "🛒",
      title: "Responsive Online Shopping System",
      description:
        "Responsive e-commerce platform with product listings, customer reviews and user profile management.",
      tech: ["HTML", "CSS"],
    },
  ];

  return (
    <section
      id="projects"
      className="projects"
      style={{
     backgroundImage: `
linear-gradient(
rgba(2,8,23,0.55),
rgba(2,8,23,0.55)
),
url(${projectsBg})
`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h2>Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-header">
              <h3>
                {project.icon} {project.title}
              </h3>

              <span className="badge">Completed</span>
            </div>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>

            {project.github && (
              <div className="project-buttons">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-link"
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
