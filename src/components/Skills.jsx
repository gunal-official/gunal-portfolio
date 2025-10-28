import React from "react";
import "../styles/Skills.css";

const skillsData = {
  "Frontend Development": [
    { name: "HTML", level: "Experienced" },
    { name: "CSS", level: "Experienced" },
    { name: "JavaScript", level: "Intermediate" },
    { name: "React", level: "Intermediate" }
  ],
  "Backend & Database": [
    { name: "MySQL", level: "Intermediate" },
    { name: "MongoDB", level: "Basic" },
    { name: "Node.js", level: "Intermediate" }
  ],
  "Data Science & ML": [
    { name: "Python", level: "Experienced" },
    { name: "NumPy", level: "Intermediate" },
    { name: "Pandas", level: "Intermediate" },
    { name: "Scikit-learn", level: "Intermediate" }
  ],
  "Tools & Cloud": [
    { name: "Git", level: "Intermediate" },
    { name: "AWS", level: "Intermediate" }
  ]
};

function Skills() {
  const getLevelClass = (level) => {
    return level.toLowerCase().replace(' ', '-');
  };

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="skills-category">
              <h3 className="category-title">{category}</h3>
              <ul className="skills-list">
                {skills.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    <span className="skill-name">{skill.name}</span>
                    <span className={`skill-badge ${getLevelClass(skill.level)}`}>
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
