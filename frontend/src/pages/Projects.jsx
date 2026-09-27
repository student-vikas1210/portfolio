import React, { useState, useEffect } from 'react';

const Projects = () => {
  const [projects, setProjects] = useState([
    { title: 'Job Portal', description: 'A comprehensive online job portal developed using the MERN stack. Features include secure user authentication, role-based access for job seekers and employers, advanced job searching and filtering, and an intuitive dashboard for managing applications.', imageUrl: '/job%20portal.png', link: 'https://github.com/student-vikas1210/online-job-portal' },
    { title: 'Clothes Store', description: 'A fully responsive e-commerce web application for a clothing brand. Built with React, it includes a dynamic product catalog, a seamless shopping cart experience, user authentication, and a streamlined checkout flow.', imageUrl: '/clothes%20store.png', link: 'https://github.com/student-vikas1210/clothes-store' },
  ]);

  useEffect(() => {
    // fetch('http://localhost:5000/api/projects')
    //   .then(res => res.json())
    //   .then(data => {
    //     if (data.length > 0) setProjects(data);
    //   })
    //   .catch(err => console.log('Using fallback static projects data.'));
  }, []);

  return (
    <section id="projects" className="container section-padding">
      <div>
        <h2 className="section-title">My Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">

              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
