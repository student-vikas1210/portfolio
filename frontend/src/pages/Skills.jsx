import React, { useState } from 'react';
import { Cpu, Layout, Server, Database, GitBranch } from 'lucide-react';

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = [
    {
      id: 'Frontend',
      title: 'Frontend Development',
      icon: <Layout size={20} />,
      skills: [
        { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
        { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
        { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      ],
    },
    {
      id: 'Backend',
      title: 'Backend & Programming',
      icon: <Server size={20} />,
      skills: [
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
        { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
        { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
        { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg' },
        { name: 'ASP.NET', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg' },
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
      ],
    },
    {
      id: 'Databases',
      title: 'Databases & Storage',
      icon: <Database size={20} />,
      skills: [
        { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
        { name: 'Oracle', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg' },
      ],
    },
    {
      id: 'Tools',
      title: 'Tools & Version Control',
      icon: <GitBranch size={20} />,
      skills: [
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
      ],
    },
  ];

  const filterTabs = ['All', 'Frontend', 'Backend', 'Databases', 'Tools'];

  const displayedCategories =
    activeFilter === 'All'
      ? categories
      : categories.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="container section-padding">
      <div className="section-header">
        <div className="section-tag">
          <Cpu size={14} />
          <span>Technical Arsenal</span>
        </div>
        <h2 className="section-title">
          Skills & <span className="gradient-text">Technologies</span>
        </h2>
        <p className="section-subtitle">
          The languages, frameworks, libraries, and developer tools I leverage to build scalable, full-stack digital solutions.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="skills-filter-nav">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`skills-filter-btn ${activeFilter === tab ? 'active' : ''}`}
          >
            {tab === 'All' ? 'All Skills' : tab}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="skills-grid-container">
        {displayedCategories.map((category) => (
          <div key={category.id} className="skill-category-box glass-card">
            <div className="skill-category-header">
              <div className="skill-category-icon">{category.icon}</div>
              <h3 className="skill-category-name">{category.title}</h3>
            </div>

            <div className="skills-tags-wrap">
              {category.skills.map((skill) => (
                <div key={skill.name} className="skill-tag-card">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="skill-tag-icon"
                    loading="lazy"
                  />
                  <span className="skill-tag-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
