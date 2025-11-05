import React from "react";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about" data-aos="fade-up">
      <h2>About Me</h2>
      <p data-aos="fade-right" data-aos-delay="100">
        I’m <strong>Aniya Jain</strong>, a B.Tech student in <strong>Mathematics and Computing</strong> 
        at Madhav Institute of Technology and Science, Gwalior (Batch 2023–2027).
        I’m passionate about building full-stack web applications, solving complex coding challenges, 
        and exploring AI-powered solutions. I enjoy blending creativity with logic to design 
        intuitive and impactful user experiences.
      </p>

      <div className="about-info" data-aos="fade-left" data-aos-delay="200">
        <p><strong>🎓 Education:</strong> Madhav Institute of Technology and Science, Gwalior</p>
        <p><strong>📍 Location:</strong> Gwalior, Madhya Pradesh, India</p>
        <p><strong>📧 Email:</strong> <a href="mailto:aniyajain2@gmail.com">aniyajain2@gmail.com</a></p>
      </div>

      {/* <img src="/liinkedindp3.jpg" alt="Aniya Jain" className="about-img" data-aos="zoom-in" data-aos-delay="300" /> */}
    </section>
  );
}

