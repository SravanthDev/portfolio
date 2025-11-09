import React from 'react';
import { Github, Dribbble, Linkedin } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="sidebar-line"></div>
        <div className="social-icons">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon">
            <Github size={24} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
            <Linkedin size={24} />
          </a>
          <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="social-icon">
            <Dribbble size={24} />
          </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;