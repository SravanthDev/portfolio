import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about-me" className="about">
      <h2 className="section-title">about-me</h2>
      <div className="about-content">
        <div className="about-text">
          <p className="about-paragraph">
            Hello, I'm Sravanth Varri!
          </p>
          <p className="about-paragraph">
            I'm a passionate full-stack developer based in India, with a burning ambition to transition into the AI engineering domain. I specialize in crafting responsive, user-centric web applications that blend creativity with cutting-edge technology.
          </p>
          <p className="about-paragraph">
            My journey in tech is driven by curiosity and a love for problem-solving. From building robust backend systems with Node.js and Express to designing intuitive frontends with React, I thrive on bringing ideas to life through code.
          </p>
          <p className="about-paragraph">
            As an open-source contributor, I believe in the power of community and collaborative innovation. I'm constantly exploring AI tools and machine learning concepts, working towards my goal of becoming an AI engineer who can build intelligent, impactful solutions.
          </p>
          <p className="about-paragraph">
            When I'm not coding, you'll find me learning the latest tech trends, experimenting with new frameworks, or contributing to projects that make a difference.
          </p>
          <button className="btn about-btn">Read more →</button>
        </div>
        <div className="about-image">
          <div className="about-image-container">
            <div className="about-placeholder">
              <span className="placeholder-emoji">👨‍🚀</span>
            </div>
            <div className="about-geometric about-geometric-1"></div>
            <div className="about-dots"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;