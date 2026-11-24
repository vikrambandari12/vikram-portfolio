import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { ArchitectureExplorer } from './components/sections/ArchitectureExplorer';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/modals/ResumeModal';

export function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* Top Fixed Navigation */}
      <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Landing */}
        <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />

        {/* About Me & Engineering Philosophy */}
        <About />

        {/* Interactive Microservices Architecture Blueprint */}
        <ArchitectureExplorer />

        {/* Technical Skills Taxonomy */}
        <Skills />

        {/* Work Experience Timeline */}
        <Experience />

        {/* Featured Projects Showcase with Architectural Diagrams */}
        <Projects />

        {/* Contact Information & Validated Message Form */}
        <Contact />
      </main>

      {/* Site Footer */}
      <Footer />

      {/* Fullscreen Printable / Downloadable Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}

export default App;
