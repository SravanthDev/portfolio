import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillsData = {
    languages: ['JavaScript', 'Python', 'HTML', 'CSS', 'TypeScript (learning)'],
    frameworks: ['React', 'Node.js', 'Express', 'Flask'],
    databases: ['MongoDB', 'MySQL', 'Prisma ORM'],
    tools: ['Git', 'VS Code', 'Postman', 'Linux'],
    ai: ['AI Tools', 'Prompt Engineering', 'Machine Learning basics'],
    other: ['Tailwind CSS (learning)', 'Open Source Contribution', 'REST APIs']
  };

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">skills</h2>
      <div className="skills-content">
        <div className="skills-grid">
          <div className="skill-category">
            <h3 className="category-title">Languages</h3>
            <div className="skills-list">
              {skillsData.languages.map((skill, index) => (
                <span key={index} className="skill-item">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="skill-category">
            <h3 className="category-title">Frameworks</h3>
            <div className="skills-list">
              {skillsData.frameworks.map((skill, index) => (
                <span key={index} className="skill-item">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="skill-category">
            <h3 className="category-title">Databases</h3>
            <div className="skills-list">
              {skillsData.databases.map((skill, index) => (
                <span key={index} className="skill-item">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="skill-category">
            <h3 className="category-title">Tools</h3>
            <div className="skills-list">
              {skillsData.tools.map((skill, index) => (
                <span key={index} className="skill-item">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="skill-category">
            <h3 className="category-title">AI & ML</h3>
            <div className="skills-list">
              {skillsData.ai.map((skill, index) => (
                <span key={index} className="skill-item">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="skill-category">
            <h3 className="category-title">Other</h3>
            <div className="skills-list">
              {skillsData.other.map((skill, index) => (
                <span key={index} className="skill-item">{skill}</span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="skills-visual">
          <div className="dots-pattern dots-pattern-1"></div>
          <div className="geometric-shape-large"></div>
          <div className="dots-pattern dots-pattern-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Skills;