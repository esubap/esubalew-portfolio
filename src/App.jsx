import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProjectModal from './components/ProjectModal';
import CVModal from './components/CVModal';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <Preloader />
        <CustomCursor />
        <AmbientBackground theme={theme} />

        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main className="relative z-10">
          <Hero onOpenCV={() => setCvOpen(true)} />
          <About />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <Education />
          <Journey />
          <Contact />
        </main>

        <Footer />
        <BackToTop />

        <ProjectModal selection={selectedProject} onClose={() => setSelectedProject(null)} />
        <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
      </div>
    </MotionConfig>
  );
}
