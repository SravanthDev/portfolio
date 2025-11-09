import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Sravanth Varri is a{' '}
            <span className="highlight">full-stack developer</span> and{' '}
            <span className="highlight">aspiring AI engineer</span>
          </h1>
          <p className="hero-description">
            Crafting intelligent web solutions where code meets creativity, one algorithm at a time
          </p>
          <button className="btn hero-btn">Contact me!!</button>
        </div>
        <div className="hero-image-container">
          <div className="dots-grid dots-top"></div>
          <div className="hero-image">
            <div className="image-placeholder">
              <span className="placeholder-icon">👨‍💻</span>
            </div>
            <div className="geometric-square square-1"></div>
            <div className="geometric-square square-2"></div>
          </div>
          <div className="dots-grid dots-right"></div>
          <div className="current-status">
            <div className="status-dot"></div>
            <span>Currently working on <strong>AI-powered projects</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;