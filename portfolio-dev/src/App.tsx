import ContactSection from "./components/ContactSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import ProjectsSection from "./components/ProjectsSection";
import Reveal from "./components/Reveal";
import TechStackSection from "./components/TechStackSection";

function App() {
  return (
    <>
      <nav>
        <NavBar />
      </nav>
      <main>
        <header>
          <Hero />
        </header>
        <Reveal>
          <TechStackSection />
        </Reveal>
        <Reveal>
          <ProjectsSection />
        </Reveal>
        <Reveal>
          <ExperienceSection />
        </Reveal>
        <Reveal>
          <EducationSection />
        </Reveal>
        <Reveal>
          <ContactSection />
        </Reveal>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;
