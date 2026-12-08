// import React from "react";
// import "./Hero.css";
// import { TypeAnimation } from "react-type-animation";

// export default function Hero() {
//   return (
//     <section id="home" className="hero" data-aos="fade-down">
//       <div className="hero-content">
//         <h1>Hello, I'm <span>Aniya Jain</span></h1>
//         <TypeAnimation
//           sequence={[
//             "Software Developer 💻",
//             1500,
//             "Problem Solver 🧠",
//             1500,
//             "Frontend Enthusiast 🎨",
//             1500,
//           ]}
//           wrapper="h2"
//           speed={50}
//           repeat={Infinity}
//           className="typing"
//         />

//         <p>
//           I’m passionate about crafting clean UI experiences, solving coding
//           challenges, and building impactful projects.
//         </p>

//         <div className="hero-buttons">
//           <a href="#projects" className="btn primary">View Projects</a>
//           <a href="#contact" className="btn secondary">Contact Me</a>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import "./Hero.css";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section id="home" className="hero" data-aos="fade-down">
      <div className="hero-content">
        <h1>
          Hello, I'm <span>Aniya Jain</span>
        </h1>

        <TypeAnimation
          sequence={[
            "Full Stack Developer 💻",
            1500,
            "Software Engineer 👩‍💻",
            1500,
            "Problem Solver 🧠",
            1500,
            "MERN Stack Developer 🚀",
            1500,
          ]}
          wrapper="h2"
          speed={50}
          repeat={Infinity}
          className="typing"
        />

        <p>
          B.Tech student in Mathematics and Computing at MITS Gwalior.
          Experienced in building full-stack applications through internships
          at IIT Delhi and IIT (BHU), Varanasi. Passionate about developing
          scalable web applications and solving real-world problems.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View Projects
          </a>

          <a href="#contact" className="btn secondary">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
