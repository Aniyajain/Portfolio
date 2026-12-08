// import React from "react";
// import "./Projects.css";

// export default function Projects() {
//   const projects = [
//     {
//       title: "Portfolio Website",
//       desc: "Developed a fully responsive personal portfolio using React, HTML, CSS, and JavaScript — viewed by 500+ users, showcasing 6+ projects, resume, and skills. Integrated Email.js for contact delivery with 100% success rate.",
//       link: "https://github.com/aniya-jain/portfolio",
//       demo: "https://portfolio-six-weld-77.vercel.app/"
//     },
//     {
//       title: "IMD Gridded Climate Dashboard",
//       desc: "Built a React + Flask dashboard for visualizing rainfall and temperature trends across 7000+ Indian subdistricts. Added support for shapefile overlays, raster clipping, and export formats (PNG, PDF, GeoTIFF).",
//       link: "https://github.com/Aniyajain/IMD-Gridded-Dashboard",
//       demo: "#"
//     }
//   ];

//   return (
//     <section id="projects" className="projects" data-aos="fade-up">
//       <h2>Projects</h2>
//       <div className="projects-grid">
//         {projects.map((proj, index) => (
//           <div className="project-card" key={index} data-aos="zoom-in" data-aos-delay={index * 200}>
//             <h3>{proj.title}</h3>
//             <p>{proj.desc}</p>
//             <div className="project-links">
//               <a href={proj.link} target="_blank" rel="noopener noreferrer">GitHub</a>
//               <a href={proj.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


import React from "react";
import "./Projects.css";

export default function Projects() {
  const projects = [
    {
      title: "Job Application Tracker",
      desc: "Developed a full-stack MERN application with user authentication, job search, saved jobs, and application tracking. Integrated REST APIs and MongoDB to manage application data, including status updates and deletion.",
      tech: "React, JavaScript, Node.js, Express.js, MongoDB",
      link: "https://github.com/Aniyajain/Job-Application-Tracker",
      demo: "https://job-application-tracker-hp2wkgj4n-aniyajain2-5080s-projects.vercel.app/"
    },
    {
      title: "National Disaster Management Dashboard",
      desc: "Developed a centralized disaster management dashboard supporting multiple disaster categories and role-based authority access. Integrated live Google Sheets updates, dynamic metrics, and responsive visualizations using the MERN stack.",
      tech: "React, JavaScript, Node.js, Express.js, MongoDB",
      link: "https://github.com/Aniyajain/NDMA-Digital-Tool"
    },
    {
      title: "IMD Gridded Climate Dashboard",
      desc: "Built a React and Flask dashboard to visualize rainfall and temperature trends across 7000+ Indian subdistricts. Implemented interactive maps, GeoJSON-based visualizations, analytical charts, and export options for PNG, PDF, and GeoTIFF.",
      tech: "React, JavaScript, Flask, Leaflet, GeoPandas",
      link: "https://github.com/Aniyajain/IMD-Gridded-Dashboard"
    },
    {
      title: "Smart Complaint and Resolution Portal",
      desc: "Developed a MERN-based complaint management portal with role-based access, complaint tracking, CRUD operations, and an analytics dashboard to monitor complaint resolution.",
      tech: "React, Node.js, Express.js, MongoDB, REST APIs",
      link: "https://github.com/Aniyajain/Smart-Complaint-and-Resolution-Portal"
    },
    {
      title: "Portfolio Website",
      desc: "Developed a responsive personal portfolio using React, HTML, CSS, and JavaScript to showcase projects, technical skills, and experience. Integrated EmailJS for contact form submissions.",
      tech: "React, HTML, CSS, JavaScript",
      link: "https://github.com/Aniyajain/Portfolio",
      demo: "https://portfolio-k027vea0u-aniyajain2-5080s-projects.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="projects" data-aos="fade-up">
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((proj, index) => (
          <div
            className="project-card"
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 150}
          >
            <h3>{proj.title}</h3>

            <p>{proj.desc}</p>

            <p className="project-tech">
              <strong>Tech Stack:</strong> {proj.tech}
            </p>

            <div className="project-links">
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              {proj.demo && (
                <a
                  href={proj.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

