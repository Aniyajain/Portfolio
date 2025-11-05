import React from "react";
import "./Skills.css";

export default function Skills() {
  const skills = [
    "Python", "Java", "C", "C++", "HTML", "CSS", "JavaScript", "React", "Flask",
    "GitHub", "Linux", "VS Code"
  ];

  return (
    <section id="skills" className="skills" data-aos="fade-up">
      <h2>My Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index} data-aos="flip-left" data-aos-delay={index * 100}>
            <p>{skill}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

