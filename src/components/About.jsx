import aboutImage from "../assets/about-image.png";
import aboutBg from "../assets/about-bg.png";
function About() {
  return (
    <section
      id="about"
      className="about"
      style={{
        backgroundImage: `
      linear-gradient(
rgba(2,8,23,0.55),
rgba(2,8,23,0.65)
      ),
      url(${aboutBg})
    `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="about-left">
        <div className="about-card">
          <img src={aboutImage} alt="About Me" />
        </div>
      </div>

      <div className="about-right">
        <span>ABOUT ME</span>

        <h2>About Me</h2>

        <p>
          I am Krishnaveni D, a Aspiring PHP Laravel Developer with hands-on
          experience in backend development, database management, REST APIs and
          CRUD applications. Passionate about building scalable web solutions
          using Laravel and MySQL.
        </p>
        <p>
          I am passionate about developing scalable web applications and
          continuously learning new technologies.
        </p>

        <button>Read More</button>
      </div>
    </section>
  );
}

export default About;
