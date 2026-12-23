import { Download, ArrowRight, Sparkles, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

const Home = () => {
  return (
    <section id="home" className="hero-section container">
      <div className="hero-grid">
        <div className="hero-content">
          {/* Availability Status Badge */}
          <div className="hero-badge-status">
            <span className="pulse-dot"></span>
            <span>Available for Opportunities</span>
          </div>

          <h2 className="hero-greeting">
            Hello, I am <span style={{ display: 'inline-block' }}>👋</span>
          </h2>

          <h1 className="hero-name">
            Vikas <span className="gradient-text">Gajera</span>
          </h1>

          <div className="hero-role">
            <Sparkles size={22} className="text-accent" />
            <span>Full Stack Web Developer</span>
          </div>

          <p className="hero-desc">
            Passionate about architecting and building fast, responsive, and intuitive web
            applications using modern web standards and full-stack development practices.
          </p>

          {/* Action Buttons */}
          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              Explore Projects <ArrowRight size={18} />
            </a>

            <a
              href="/vikas-gajera cv.pdf"
              download="Vikas_Gajera_CV.pdf"
              className="btn btn-glass"
            >
              Download CV <Download size={18} />
            </a>

            {/* Social Icons */}
            <div className="hero-socials">
              <a
                href="https://github.com/student-vikas1210"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="mailto:v831891@gmail.com"
                className="hero-social-link"
                title="Email: v831891@gmail.com"
                aria-label="Email: v831891@gmail.com"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Hero Visual Avatar */}
        <div className="hero-visual-wrapper">
          {/* Profile Image with Ambient Frame */}
          <div className="hero-avatar-frame">
            <div className="hero-avatar-inner">
              <img
                src="/profile photo.png"
                alt="Vikas Gajera - Web Developer"
                className="hero-avatar-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Stats Row */}
      <div className="hero-stats-bar">
        <div className="stat-card glass-card">
          <div className="stat-value gradient-text">12+</div>
          <div className="stat-label">Technologies Mastered</div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-value gradient-text">Full Stack</div>
          <div className="stat-label">Web Development</div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-value gradient-text">BCA & MCA</div>
          <div className="stat-label">Academic Foundations</div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-value gradient-text">100%</div>
          <div className="stat-label">Responsive & Scalable</div>
        </div>
      </div>
    </section>
  );
};

export default Home;
