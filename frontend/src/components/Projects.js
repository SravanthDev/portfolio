import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'AI Content Generator',
      description: 'AI-powered content generation platform with natural language processing',
      tags: ['React', 'Python', 'OpenAI', 'Node.js'],
      image: null
    },
    {
      id: 2,
      title: 'Task Management System',
      description: 'Full-stack task management app with real-time collaboration features',
      tags: ['React', 'Express', 'MongoDB', 'Socket.io'],
      image: null
    },
    {
      id: 3,
      title: 'E-Commerce Platform',
      description: 'Modern e-commerce solution with payment integration and admin dashboard',
      tags: ['React', 'Node.js', 'Prisma', 'MySQL'],
      image: null
    }
  ];

  return (
    <section id="works" className="projects">
      <div className="section-header">
        <h2 className="section-title">projects</h2>
        <a href="#" className="view-all">View all →</a>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <div className="project-placeholder">
                <span className="project-icon">🖥️</span>
              </div>
              <div className="project-tags">
                {project.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-links">
                <button className="btn btn-sm">
                  <ExternalLink size={16} />
                  Live
                </button>
                <button className="btn btn-sm">
                  <Github size={16} />
                  Code
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;