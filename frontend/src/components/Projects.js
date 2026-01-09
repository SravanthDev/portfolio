import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import jobPortalImg from '../assets/job-portal.png';
import movieWebsiteImg from '../assets/movie-website.png';
import projectSubmissionImg from '../assets/project-submission.png';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Job Portal',
      role: 'Full-Stack Developer',
      date: 'October 2025',
      description: 'Built a full-stack job portal connecting recruiters and candidates with secure JWT-based authentication, role-based access, job postings, resume uploads, and application tracking.',
      tags: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'JWT'],
      github: 'https://github.com/SravanthDev/Job-Portal',
      live: 'https://job-portal-hazel-phi.vercel.app/',
      icon: '💼',
      image: jobPortalImg
    },
    {
      id: 2,
      title: 'Movie Discovery Website',
      role: 'Frontend Developer',
      date: 'May 2025',
      description: 'Built a responsive movie discovery app with real-time search, debounced input, smooth client-side state management, and TMDB API integration for dynamic movie data.',
      tags: ['React', 'Vite', 'Tailwind CSS', 'TMDB API'],
      github: 'https://github.com/SravanthDev/movie-website',
      live: 'https://movie-website-nine-psi.vercel.app/',
      icon: '🎬',
      image: movieWebsiteImg
    },
    {
      id: 3,
      title: 'Project Submission Website',
      role: 'Backend Developer',
      date: 'March 2025',
      description: 'Designed backend services and APIs for a project submission platform with Hugging Face ML model integration to detect duplicate or similar project submissions.',
      tags: ['Node.js', 'Express.js', 'MongoDB', 'Hugging Face'],
      github: 'https://github.com/SravanthDev/ProjectPort/tree/backend-new',
      live: 'https://project-port-lstc.vercel.app/',
      icon: '📁',
      image: projectSubmissionImg
    }
  ];

  return (
    <section id="works" className="projects">
      <div className="section-header">
        <h2 className="section-title">projects</h2>
        <a href="https://github.com/SravanthDev" target="_blank" rel="noopener noreferrer" className="view-all">View all →</a>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              {project.image ? (
                <img src={project.image} alt={project.title} className="project-img" />
              ) : (
                <div className="project-placeholder">
                  <span className="project-icon">{project.icon}</span>
                </div>
              )}
              <div className="project-tags">
                {project.tags.slice(0, 4).map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
            <div className="project-content">
              <div className="project-meta">
                <span className="project-role">{project.role}</span>
                <span className="project-date">{project.date}</span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                  <ExternalLink size={16} />
                  Live
                </a>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                  <Github size={16} />
                  Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;