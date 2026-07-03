import skillsBg from "../assets/skills-bg.png";
function Skills() {
  return (
<section
  id="skills"
  className="skills"
  style={{
    backgroundImage: `
      linear-gradient(
      rgba(0,0,0,0.15),
rgba(0,0,0,0.15)
      ),
      url(${skillsBg})
    `,
  }}
>
      <h2>Professional Skills</h2>

      <div className="skill-category">
        <h3>Languages</h3>
        <div className="skill-tags">
          <span>C</span>
          <span>Python</span>
          <span>Java</span>
          <span>PHP</span>
        </div>
      </div>

      <div className="skill-category">
        <h3>Front-end Technologies</h3>
        <div className="skill-tags">
          <span>ReactJS</span>
          <span>HTML</span>
          <span>CSS</span>
        </div>
      </div>

      <div className="skill-category">
        <h3>Back-end Technologies</h3>
        <div className="skill-tags">
          <span>MySQL</span>
          <span>Laravel</span>
        </div>
      </div>

      <div className="skill-category">
        <h3>Developer Tools</h3>
        <div className="skill-tags">
          <span>Git</span>
          <span>GitHub</span>
          <span>VS Code</span>
          <span>Postman</span>
        </div>
      </div>

      <div className="skill-category">
        <h3>Development Environment</h3>
        <div className="skill-tags">
          <span>XAMPP</span>
        </div>
      </div>

      <div className="skill-category">
        <h3>API & Security</h3>
        <div className="skill-tags">
          <span>RESTful APIs</span>
          <span>CRUD</span>
          <span>Authentication</span>
          <span>RBAC</span>
        </div>
      </div>
    </section>
  );
}

export default Skills;
