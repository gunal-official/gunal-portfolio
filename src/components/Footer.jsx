import React from "react";
import "../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-nav">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-social">
            <a href="https://www.linkedin.com/in/gunal-d/" target="_blank" rel="noreferrer" title="LinkedIn">
              LinkedIn
            </a>
            <a href="https://github.com/gunal-official" target="_blank" rel="noreferrer" title="GitHub">
              GitHub
            </a>
            <a href="mailto:gunalsoftware@gmail.com" title="Email">
              Email
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {currentYear} Gunal D. All rights reserved.</p>
          <a href="#hero" className="back-to-top" aria-label="Back to top">
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
