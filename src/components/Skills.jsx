// import React from "react";
// import "./Skills.css";

// export default function Skills() {
//   const skills = [
//     "Python", "Java", "C", "C++", "HTML", "CSS", "JavaScript", "React", "Flask",
//     "GitHub", "Linux", "VS Code"
//   ];

//   return (
//     <section id="skills" className="skills" data-aos="fade-up">
//       <h2>My Skills</h2>
//       <div className="skills-grid">
//         {skills.map((skill, index) => (
//           <div className="skill-card" key={index} data-aos="flip-left" data-aos-delay={index * 100}>
//             <p>{skill}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


import React from "react";
import "./Skills.css";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "JavaScript", "Python", "C", "C++"]
    },
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "React"]
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "Flask", "REST APIs"]
    },
    {
      title: "Database",
      skills: ["MongoDB", "SQL", "SQLite"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "Linux", "Leaflet", "GeoJSON"]
    },
    {
      title: "Core Computer Science",
      skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"]
    }
  ];

  return (
    <section id="skills" className="skills" data-aos="fade-up">
      <h2>My Skills</h2>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div
            className="skill-card"
            key={index}
            data-aos="flip-left"
            data-aos-delay={index * 100}
          >
            <h3>{category.title}</h3>

            <div className="skill-items">
              {category.skills.map((skill, skillIndex) => (
                <span className="skill-item" key={skillIndex}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
