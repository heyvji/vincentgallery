import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('vijay_portfolio_theme');
    if (saved) return saved === 'dark';
    return true; // Default to modern dark mode
  });

  const glowRef = useRef(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('vijay_portfolio_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('vijay_portfolio_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const glowEl = glowRef.current;
    if (!glowEl) return;

    let frameId = null;

    const handleMouseMove = (e) => {
      if (frameId) cancelAnimationFrame(frameId);
      const { clientX, clientY } = e;
      frameId = requestAnimationFrame(() => {
        glowEl.style.opacity = '1';
        glowEl.style.background = darkMode
          ? `radial-gradient(500px circle at ${clientX}px ${clientY}px, rgba(240, 78, 35, 0.13), transparent 80%)`
          : `radial-gradient(500px circle at ${clientX}px ${clientY}px, rgba(240, 78, 35, 0.08), transparent 80%)`;
      });
    };

    const handleMouseLeave = () => {
      if (frameId) cancelAnimationFrame(frameId);
      glowEl.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [darkMode]);

  return (
    <div className="min-h-screen relative selection:bg-brand-500 selection:text-isabella-50">
      {/* Cursor Glow Overlay */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-30 opacity-0 transition-opacity duration-300"
      />
      {/* Subtle Background Grid Pattern */}
      {/* <div 
        className="fixed inset-0 pointer-events-none -z-20 opacity-20 dark:opacity-30"
        style={{
          backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      ></div> */}

      {/* Navigation */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
