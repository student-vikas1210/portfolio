import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import { ArrowUp, Heart, Code2 } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* Background Ambient Glow Effects */}
      <div className="ambient-glow-wrapper" aria-hidden="true">
        <div className="ambient-glow-1"></div>
        <div className="ambient-glow-2"></div>
        <div className="ambient-glow-3"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* Floating Glassmorphic Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Modern Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="nav-logo-badge"><Code2 size={16} /></span>
              <div>
                <strong style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                  Vikas Gajera
                </strong>
                <p className="footer-tagline">Full Stack Web Developer & Software Enthusiast</p>
              </div>
            </div>

            <ul className="footer-links">
              <li><a href="#home" className="footer-link">Home</a></li>
              <li><a href="#about" className="footer-link">About</a></li>
              <li><a href="#skills" className="footer-link">Skills</a></li>
              <li><a href="#projects" className="footer-link">Projects</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          <div className="footer-bottom">
            <p>
              Designed & Built with <Heart size={14} color="#ec4899" fill="#ec4899" style={{ display: 'inline', verticalAlign: 'middle', margin: '0 2px' }} /> by Vikas Gajera
            </p>
            <p>© {new Date().getFullYear()} Vikas Gajera. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`back-to-top-btn ${showScrollTop ? 'visible' : ''}`}
        aria-label="Scroll to top of page"
        title="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}

export default App;
