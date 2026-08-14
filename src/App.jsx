import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Skills from './components/Skills';
import Projects from './components/Projects';
import DSASection from './components/DSASection';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';
import { CheckCircle2 } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState('dark');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <div className="app-container" style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* Sticky Glass Navbar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenResume={() => setResumeModalOpen(true)} />
        <StatsBar />
        <Skills />
        <Projects />
        <DSASection />
        <Education />
        <Achievements />
        <Contact showToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Document Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        showToast={showToast}
      />

      {/* Global Notification Toast */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">
            <CheckCircle2 size={20} color="var(--accent-emerald)" />
            <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
