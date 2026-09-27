import React from 'react';
import { Download } from 'lucide-react';

const Home = () => {
  return (
    <section id="home" className="home-section container">
      <div className="home-card">
        <div className="home-content">
          <div className="window-controls">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          
          <h1 className="greeting">Hi, I'm</h1>
          <h2 className="name">Vikas Gajera</h2>
          <h3 className="role">Web Developer</h3>
          
          <p className="bio-short">
            I build clean, responsive and<br/>user friendly websites.
          </p>
          
          <a href="/vikas-gajera cv.pdf" download="Vikas_Gajera_CV.pdf" className="btn btn-outline download-btn">
            Download CV <Download size={18} />
          </a>
        </div>
        
        <div className="home-image animate-float">
          {/* Placeholder for character illustration */}
          <img 
            src="/profile photo.png" 
            alt="Profile Photo" 
            className="profile-img"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
