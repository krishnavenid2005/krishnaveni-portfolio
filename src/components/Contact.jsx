import contactBg from "../assets/contact-bg.png";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section
  id="contact"
  className="contact"
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(2,8,23,0.80),
        rgba(2,8,23,0.80)
      ),
      url(${contactBg})
    `,
   backgroundPosition: "center 70%",
   backgroundPosition: "center 30%",
    backgroundRepeat: "no-repeat",
  }}
>
      <h2>Contact Me</h2>

      <div className="contact-grid">

        <div className="contact-card">
          <FaEnvelope />
          <h3>Email</h3>
          <p>krishnavenid2005@gmail.com</p>
        </div>

        <div className="contact-card">
          <FaPhone />
          <h3>Phone</h3>
          <p>+91 9361500514</p>
        </div>

        <div className="contact-card">
          <FaGithub />
          <h3>GitHub</h3>
          <a
            href="https://github.com/krishnavenid2005"
            target="_blank"
          >
            View Profile
          </a>
        </div>

        <div className="contact-card">
          <FaLinkedin />
          <h3>LinkedIn</h3>
          <a
            href="https://www.linkedin.com/in/krishnaveni-deepak-0748a5278"
            target="_blank"
             rel="noopener noreferrer"
          >
            View Profile
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;