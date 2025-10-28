import React from "react";
import "../styles/Experience.css";

const experiences = [
  {
    title: "Web Developer",
    duration: "2+ years",
    description: "Developed responsive web applications using modern frameworks and technologies.",
    icon: "💻"
  },
  {
    title: "Data Science Projects",
    duration: "Recent",
    description: "Built predictive models, analytics dashboards, and data visualization tools.",
    icon: "📊"
  },
  {
    title: "Machine Learning Applications",
    duration: "Recent",
    description: "Implemented ML solutions including recommendation systems and NLP applications.",
    icon: "🤖"
  }
];

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-grid">
          {experiences.map((exp, i) => (
            <div className="experience-card" key={i}>
              <div className="exp-icon">{exp.icon}</div>
              <h3>{exp.title}</h3>
              <span className="duration">{exp.duration}</span>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
