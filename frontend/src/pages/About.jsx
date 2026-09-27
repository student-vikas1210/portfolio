import React from 'react';
import { User, Mail, MapPin, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="container section-padding">
      <div className="about-card">
        <div className="about-image animate-float" style={{ animationDelay: '1s' }}>
          <img
            src="/profile photo.png"
            alt="About Photo"
            className="profile-img"
          />
        </div>

        <div className="about-content">
          <h2 className="section-title">About Me</h2>

          <p className="about-bio">
            I'm a passionate web developer who loves to create beautiful and functional websites.
            <br /><br />
            I enjoy learning new technologies and solving real-world problems.
          </p>

          <div className="contact-info-list">
            <div className="contact-item">
              <User className="contact-icon" size={20} />
              <span className="contact-label">Name :</span>
              <span className="contact-value">Vikas Gajera</span>
            </div>
            <div className="contact-item">
              <Mail className="contact-icon" size={20} />
              <span className="contact-label">Email :</span>
              <span className="contact-value">v831891@gmail.com</span>
            </div>
            <div className="contact-item">
              <MapPin className="contact-icon" size={20} />
              <span className="contact-label">Location:</span>
              <span className="contact-value">Amreli, India</span>
            </div>
          </div>

          <div className="contact-info-list" style={{ marginTop: '2rem' }}>
            <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--primary)', fontFamily: '"Caveat", cursive' }}>Education</h3>

            <div className="contact-item" style={{ alignItems: 'flex-start' }}>
              <GraduationCap className="contact-icon" size={24} style={{ marginTop: '4px' }} />
              <div>
                <div className="font-bold" style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}>BCA (Bachelor of Computer Application)</div>
                <div className="text-muted" style={{ fontSize: '0.95rem' }}>Saurashtra University, Rajkot</div>
              </div>
            </div>

            <div className="contact-item" style={{ alignItems: 'flex-start' }}>
              <GraduationCap className="contact-icon" size={24} style={{ marginTop: '4px' }} />
              <div>
                <div className="font-bold" style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}>MCA (Master of Computer Application)</div>
                <div className="text-muted" style={{ fontSize: '0.95rem' }}>Sardar Patel University, Anand</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
