import profile from "../assets/profile.jpg";
import bg from "../assets/background.png";

function Hero() {
  return (
    <section
      className="hero"
      id="home"
      style={{
        backgroundImage: `
      linear-gradient(
rgba(2,8,23,0.80),
rgba(2,8,23,0.90)
      ),
      url(${bg})
    `,
        marginTop: "-100px",
        paddingTop: "180px",
        backgroundSize: "180%",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="hero-left">
        <p className="hero-badge">👋 Welcome to My Portfolio</p>
        <h1>Hi, I'm Krishnaveni D</h1>

        <h2>PHP Laravel Developer</h2>

        <p>
          Passionate about developing secure, scalable and high-performance web
          applications using PHP, Laravel Framework, MySQL and REST APIs.
        </p>

        <div className="buttons">
          <a href="/resume.pdf" download className="resume-btn">
            Download Resume
          </a>
          <a href="#contact" className="contact-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-right">
        <img src={profile} alt="Krishnaveni" />
      </div>
    </section>
  );
}

export default Hero;
