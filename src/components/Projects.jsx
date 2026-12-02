import React from "react";
import "./Projects.css";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "Developed a fully responsive personal portfolio using React, HTML, CSS, and JavaScript — viewed by 500+ users, showcasing 6+ projects, resume, and skills. Integrated Email.js for contact delivery with 100% success rate.",
      link: "https://github.com/aniya-jain/portfolio",
      demo: "https://portfolio-six-weld-77.vercel.app/"
    },
    {
      title: "IMD Gridded Climate Dashboard",
      desc: "Built a React + Flask dashboard for visualizing rainfall and temperature trends across 7000+ Indian subdistricts. Added support for shapefile overlays, raster clipping, and export formats (PNG, PDF, GeoTIFF).",
      link: "https://github.com/Aniyajain/IMD-Gridded-Dashboard",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="projects" data-aos="fade-up">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((proj, index) => (
          <div className="project-card" key={index} data-aos="zoom-in" data-aos-delay={index * 200}>
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
            <div className="project-links">
              <a href={proj.link} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={proj.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

