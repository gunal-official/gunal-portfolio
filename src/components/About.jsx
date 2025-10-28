import React from "react";
import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-image">
            <div className="profile-placeholder">GD</div>
          </div>
          <div className="about-details">
            <div className="about-stats">
              <div className="stat-card">
                <h3>2+ years</h3>
                <p>Experience</p>
                <span>Web Developer</span>
              </div>
              <div className="stat-card">
                <h3>B.Tech CSE</h3>
                <p>Education</p>
                <span>Jain University</span>
              </div>
              <div className="stat-card">
                <h3>Diploma CSE</h3>
                <p>Foundation</p>
                <span>Completed</span>
              </div>
            </div>
            <p className="about-text">
              Hi 👋, I'm Gunal, a final-year B.Tech Computer Science Engineering student at Jain University
              with a strong passion for data science, machine learning, and cloud computing. Over the past
              few years, I've built a solid foundation in Python, statistics, and data visualization, and I've
              applied these skills to hands-on projects in predictive modeling, analytics dashboards, and
              machine learning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
