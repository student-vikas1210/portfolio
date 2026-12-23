import React from 'react';
import { User, Mail, MapPin, GraduationCap, Code2, Layout, Zap, Terminal } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="container section-padding">
      <div className="section-header">
        <div className="section-tag">
          <Terminal size={14} />
          <span>About Me</span>
        </div>
       
       
      </div>

      <div className="about-grid">
        {/* Left Column: Developer Terminal & Core Strengths */}
        <div>
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="window-dots">
                <span className="window-dot red"></span>
                <span className="window-dot yellow"></span>
                <span className="window-dot green"></span>
              </div>
              <span className="terminal-title">developer_profile.js</span>
            </div>

            <div className="terminal-body">
              <div className="terminal-line">
                <span className="code-keyword">const</span>{' '}
                <span className="code-variable">developer</span> = {'{'}
              </div>
              <div className="terminal-line" style={{ paddingLeft: '1.5rem' }}>
                <span className="code-variable">name</span>:{' '}
                <span className="code-string">'Vikas Gajera'</span>,
              </div>
              <div className="terminal-line" style={{ paddingLeft: '1.5rem' }}>
                <span className="code-variable">role</span>:{' '}
                <span className="code-string">'Full Stack Web Developer'</span>,
              </div>
              <div className="terminal-line" style={{ paddingLeft: '1.5rem' }}>
                <span className="code-variable">specialization</span>:{' '}
                <span className="code-bracket">[</span>
                <span className="code-string">'React'</span>,{' '}
                <span className="code-string">'Node.js'</span>,{' '}
                <span className="code-string">'MERN Stack'</span>
                <span className="code-bracket">]</span>,
              </div>
              <div className="terminal-line" style={{ paddingLeft: '1.5rem' }}>
                <span className="code-variable">passion</span>:{' '}
                <span className="code-string">'Building performant & intuitive digital products'</span>,
              </div>
              <div className="terminal-line" style={{ paddingLeft: '1.5rem' }}>
                <span className="code-variable">status</span>:{' '}
                <span className="code-string">'Ready to engineer solutions'</span>
              </div>
              <div className="terminal-line">{'}'};</div>
              <div className="terminal-line" style={{ marginTop: '0.5rem' }}>
                <span className="code-comment">// Let's turn complex problems into elegant user experiences</span>
              </div>
            </div>
          </div>

          {/* Core Strengths Grid */}
          <div className="about-features">
            <div className="feature-pill glass-card">
              <div className="feature-icon-wrapper">
                <Code2 size={20} />
              </div>
              <div>
                <div className="feature-title">Clean Code</div>
              </div>
            </div>

            <div className="feature-pill glass-card">
              <div className="feature-icon-wrapper">
                <Layout size={20} />
              </div>
              <div>
                <div className="feature-title">Responsive UI</div>
              </div>
            </div>

            <div className="feature-pill glass-card">
              <div className="feature-icon-wrapper">
                <Zap size={20} />
              </div>
              <div>
                <div className="feature-title">Fast Performance</div>
              </div>
            </div>

            <div className="feature-pill glass-card">
              <div className="feature-icon-wrapper">
                <Terminal size={20} />
              </div>
              <div>
                <div className="feature-title">Modern Stack</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bio & Education */}
        <div className="about-details-column">
          <p className="about-bio-text">
            I am a full-stack web developer deeply focused on creating clean, accessible, and
            impactful web experiences. Having completed my Bachelor's and Master's degrees in Computer
            Applications, I bridge conceptual software design with modern web technologies like React,
            Node.js, Express, and MongoDB.
          </p>

          {/* Quick Info Box */}
          <div className="info-details-card glass-card">
            <div className="info-item">
              <div className="info-icon">
                <User size={18} />
              </div>
              <span className="info-label">Name</span>
              <span className="info-value">Vikas Gajera</span>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Mail size={18} />
              </div>
              <span className="info-label">Email</span>
              <a href="mailto:v831891@gmail.com" className="info-value" style={{ color: 'var(--primary-light)' }}>
                v831891@gmail.com
              </a>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <MapPin size={18} />
              </div>
              <span className="info-label">Location</span>
              <span className="info-value">Amreli, Gujarat, India</span>
            </div>
          </div>

          {/* Education Timeline */}
          <h3 className="education-section-title">
            <GraduationCap size={22} className="text-accent" />
            <span>Academic Background</span>
          </h3>

          <div className="timeline">
            <div className="timeline-item glass-card">
              <span className="timeline-marker"></span>
              <div className="timeline-degree">Master of Computer Application (MCA)</div>
              <div className="timeline-institution">Sardar Patel University, Anand</div>
            </div>

            <div className="timeline-item glass-card">
              <span className="timeline-marker"></span>
              <div className="timeline-degree">Bachelor of Computer Application (BCA)</div>
              <div className="timeline-institution">Saurashtra University, Rajkot</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
