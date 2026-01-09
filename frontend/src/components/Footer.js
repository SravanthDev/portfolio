import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">⚡</span>
              <span>Sravanth Varri</span>
            </div>
            <p className="footer-tagline">sravanth7762@gmail.com</p>
            <p className="footer-description">Full-stack developer and aspiring AI engineer</p>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Media</h3>
            <div className="footer-social">
              <a href="https://github.com/SravanthDev" target="_blank" rel="noopener noreferrer" className="footer-icon">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/sravanth-varri/" target="_blank" rel="noopener noreferrer" className="footer-icon">
                <Linkedin size={24} />
              </a>
              <a href="mailto:sravanth7762@gmail.com" className="footer-icon">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© Copyright 2025. Made by Sravanth Varri</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;