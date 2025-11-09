import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span>Sravanth</span>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link"><span>#</span>home</a>
          <a href="#works" className="nav-link"><span>#</span>works</a>
          <a href="#skills" className="nav-link"><span>#</span>skills</a>
          <a href="#about-me" className="nav-link"><span>#</span>about-me</a>
          <a href="#contacts" className="nav-link"><span>#</span>contacts</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;