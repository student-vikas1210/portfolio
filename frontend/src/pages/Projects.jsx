import { ExternalLink, FolderGit2, ArrowRight } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';

const Projects = () => {
  const projects = [
    {
      title: 'Online Job Portal',
      category: 'MERN Full Stack',
      description:
        'A comprehensive job portal web platform built with the MERN stack. Features secure authentication, role-based dashboards for job seekers & recruiters, rich job search and filtering, and streamlined application tracking.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'CSS3'],
      link: 'https://github.com/student-vikas1210/online-job-portal',
      demoUrl: 'https://github.com/student-vikas1210/online-job-portal',
    },
    {
      title: 'Modern Clothes Store',
      category: 'E-Commerce Web App',
      description:
        'A sleek, responsive digital e-commerce store designed for modern apparel brands. Engineered with React, featuring dynamic product filtering, persistent shopping cart management, user accounts, and an intuitive checkout flow.',
      technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS Modules', 'Responsive Design'],
      link: 'https://github.com/student-vikas1210/clothes-store',
      demoUrl: 'https://github.com/student-vikas1210/clothes-store',
    },
  ];

  return (
    <section id="projects" className="container section-padding">
      <div className="section-header">
        <div className="section-tag">
          <FolderGit2 size={14} />
          <span>Featured Work</span>
        </div>
        <h2 className="section-title">
          Recent Web <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle">
          Showcasing real-world web applications built with full-stack architectures, clean interfaces, and user-centered design.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article key={index} className="project-card glass-card">
            {/* Project Content */}
            <div className="project-content">
              <div className="project-card-header">
                <div className="project-icon-box">
                  <FolderGit2 size={22} />
                </div>
                <span className="project-badge-tag">{project.category}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              {/* Technologies Pills */}
              <div className="project-tech-tags">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="project-actions">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <GithubIcon size={16} /> Code Repository
                </a>

                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass btn-sm"
                >
                  View Details <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* GitHub Callout Banner */}
      <div className="github-banner-card glass-card">
        <div className="github-banner-content">
          <h3 className="github-banner-title">
            Want to see more of my <span className="gradient-text">open-source code</span>?
          </h3>
          <p className="github-banner-subtitle">
            I regularly build experimental projects, components, and tools. Check out my GitHub profile for all repositories and source code.
          </p>
          <a
            href="https://github.com/student-vikas1210"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <GithubIcon size={18} /> Visit GitHub Profile <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
