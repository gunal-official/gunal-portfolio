import React from "react";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hello">Hello, I'm</span>
          <h1 className="name">Gunal D</h1>
          <h2 className="title">Data Scientist</h2>
          <p className="subtitle">Final Year B.Tech CSE Student | Machine Learning Enthusiast</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Contact Info</a>
            <a href="/CV.pdf" className="btn btn-secondary" download>Download CV</a>
          </div>
          <div className="hero-social">
            <a href="https://www.linkedin.com/in/gunal-d/" target="_blank" rel="noreferrer" title="LinkedIn">
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/gunal-official" target="_blank" rel="noreferrer" title="GitHub">
              <span>GitHub</span>
            </a>
            <a href="mailto:gunalsoftware@gmail.com" title="Email">
              <span>Email</span>
            </a>
          </div>
        </div>
        <div className="hero-avatar">
          <div className="avatar-circle">GD</div>
        </div>
      </div>
      <div className="scroll-indicator">
        <a href="#about">&#8595;</a>
      </div>
    </section>
  );
}

export default Hero;
