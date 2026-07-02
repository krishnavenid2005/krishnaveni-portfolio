import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <About/>
      <Education/>
      <Skills/>
      <Experience/>
      <Projects/>
      <Certificates/>
      <Contact/>

      <footer className="footer">
  <p>© 2026 Krishnaveni D. All Rights Reserved.</p>
</footer>
    </>
  );
}

export default App;
