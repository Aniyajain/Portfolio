// 
import React from "react";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about" data-aos="fade-up">
      <h2>About Me</h2>

      <p data-aos="fade-right" data-aos-delay="100">
        I'm <strong>Aniya Jain</strong>, a Software Engineer Intern and
        B.Tech student in <strong>Mathematics and Computing</strong> at
        Madhav Institute of Technology and Science, Gwalior (2023–2027),
        with a CGPA of 8.12.

        I have experience building full-stack web applications through
        internships at <strong>IIT Delhi</strong> and
        <strong> IIT (BHU), Varanasi</strong>. I enjoy developing
        scalable applications, creating interactive user interfaces,
        designing efficient backend systems, and solving complex
        Data Structures and Algorithms problems.

        I'm passionate about software development and continuously
        learning new technologies to build practical, impactful solutions.
      </p>

      <div className="about-info" data-aos="fade-left" data-aos-delay="200">
        <p>
          <strong>🎓 Education:</strong> B.Tech in Mathematics and Computing,
          MITS Gwalior (2023–2027)
        </p>

        <p>
          <strong>💼 Experience:</strong> Full Stack Developer Intern
          at IIT Delhi and IIT (BHU), Varanasi
        </p>

        <p>
          <strong>📍 Location:</strong> Gwalior, Madhya Pradesh, India
        </p>

        <p>
          <strong>📧 Email:</strong>{" "}
          <a href="mailto:aniyajain2@gmail.com">
            aniyajain2@gmail.com
          </a>
        </p>

        <p>
          <strong>📞 Phone:</strong>{" "}
          <a href="tel:+917828075161">
            +91 7828075161
          </a>
        </p>
      </div>

      {/* <img src="/liinkedindp3.jpg" alt="Aniya Jain" className="about-img" data-aos="zoom-in" data-aos-delay="300" /> */}
    </section>
  );
}
