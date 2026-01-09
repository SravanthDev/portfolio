import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="sidebar-line"></div>
        <div className="social-icons">
          <a href="https://github.com/SravanthDev" target="_blank" rel="noopener noreferrer" className="social-icon">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/sravanth-varri/" target="_blank" rel="noopener noreferrer" className="social-icon">
            <Linkedin size={24} />
          </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;