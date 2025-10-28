import React from "react";
import "../styles/Projects.css";

const projects = [
  {
    title: "UPI Transaction Recommendation System",
    description: "ML-based recommendation system analyzing user behavior patterns for personalized UPI transaction suggestions.",
    technologies: ["Python", "Machine Learning", "Pandas", "Scikit-learn"],
    github: "https://github.com/gunal-official",
    demo: "#",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  },
  {
    title: "Data Analytics Dashboard",
    description: "Interactive real-time dashboard for comprehensive data visualization and business analytics.",
    technologies: ["Python", "Streamlit", "Plotly", "Pandas"],
    github: "https://github.com/gunal-official",
    demo: "#",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
  },
  {
    title: "OCR & NLP Processing System",
    description: "Advanced document processing system with OCR capabilities and natural language understanding.",
    technologies: ["Python", "TensorFlow", "NLP", "FastAPI"],
    github: "https://github.com/gunal-official",
    demo: "#",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
  },
  {
    title: "AI Chatbot with RAG",
    description: "Intelligent conversational AI using Retrieval-Augmented Generation for context-aware responses.",
    technologies: ["Python", "FastAPI", "Chainlit", "LLM"],
    github: "https://github.com/gunal-official",
    demo: "#",
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
  }
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Browse My Recent Projects</h2>
        <p className="section-subtitle">Explore my portfolio of data science and web development projects</p>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <div className="project-card" key={i}>
              <div 
                className="project-thumbnail" 
                style={{ background: project.gradient }}
              >
                <span className="project-initial">{project.title[0]}</span>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                    GitHub
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="project-link">
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
