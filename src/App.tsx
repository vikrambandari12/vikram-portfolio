import { useState, lazy, Suspense } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/modals/ResumeModal';

// Lazy-load non-critical sections for faster initial render
const About = lazy(() => import('./components/sections/About').then(m => ({ default: m.About })));
const ArchitectureExplorer = lazy(() => import('./components/sections/ArchitectureExplorer').then(m => ({ default: m.ArchitectureExplorer })));
const Skills = lazy(() => import('./components/sections/Skills').then(m => ({ default: m.Skills })));
const Experience = lazy(() => import('./components/sections/Experience').then(m => ({ default: m.Experience })));
const Projects = lazy(() => import('./components/sections/Projects').then(m => ({ default: m.Projects })));
const Contact = lazy(() => import('./components/sections/Contact').then(m => ({ default: m.Contact })));
const PortfolioChatbot = lazy(() => import('./components/chat/PortfolioChatbot').then(m => ({ default: m.PortfolioChatbot })));

// Minimal loading fallback for each lazy section
const SectionFallback = () => (
  <div className="py-24 flex items-center justify-center">
    <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
  </div>
);

export function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* Top Fixed Navigation */}
      <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Landing — eagerly loaded for first paint */}
        <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />

        {/* Lazy-loaded below-fold sections */}
        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ArchitectureExplorer />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Experience />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      {/* Site Footer */}
      <Footer />

      {/* Fullscreen Printable / Downloadable Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      {/* Floating AI Portfolio Assistant */}
      <Suspense fallback={null}>
        <PortfolioChatbot />
      </Suspense>
    </div>
  );
}

export default App;
