// import React from "react";
// import "./Contact.css";

// export default function Contact() {
//   return (
//     <section id="contact" className="contact" data-aos="fade-up">
//       <h2 data-aos="fade-down">Contact Me</h2>
//       <p data-aos="fade-right" data-aos-delay="100">
//         Let’s connect and build something amazing together 🚀
//       </p>

//       <div className="contact-info" data-aos="fade-left" data-aos-delay="200">
//         <p>📧 <a href="mailto:aniyajain2@gmail.com">aniyajain2@gmail.com</a></p>
//         <p>📍 Gwalior, Madhya Pradesh, India</p>
//       </div>

//       <div className="contact-links" data-aos="zoom-in" data-aos-delay="300">
//         <a href="https://linkedin.com/in/aniya-jain-2467a3295" target="_blank" rel="noopener noreferrer">LinkedIn</a>
//         <a href="https://leetcode.com/u/Aniya_Jain" target="_blank" rel="noopener noreferrer">LeetCode</a>
//         <a href="https://www.geeksforgeeks.org/user/aniyajavggy/" target="_blank" rel="noopener noreferrer">GeeksforGeeks</a>
//         <a href="https://www.hackerrank.com/aniyajain204" target="_blank" rel="noopener noreferrer">HackerRank</a>
//       </div>
//     </section>
//   );
// }


import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact" data-aos="fade-up">
      <h2 data-aos="fade-down">Contact Me</h2>

      <p data-aos="fade-right" data-aos-delay="100">
        Let's connect and build something amazing together 🚀
      </p>

      <div className="contact-info" data-aos="fade-left" data-aos-delay="200">
        <p>
          📧 <a href="mailto:aniyajain2@gmail.com">
            aniyajain2@gmail.com
          </a>
        </p>

        <p>
          📞 <a href="tel:+917828075161">
            +91 7828075161
          </a>
        </p>

        <p>📍 Gwalior, Madhya Pradesh, India</p>
      </div>

      
<div className="contact-links" data-aos="zoom-in" data-aos-delay="300">
  <a href="https://linkedin.com/in/aniya-jain-2467a3295" target="_blank" rel="noopener noreferrer">
    <span className="social-icon linkedin-icon" style={{
      color: "white",
      fontSize: "24px",
      marginRight: "9px"
    }}>in</span>
    LinkedIn
  </a>
 <br />
  <a href="https://github.com/Aniyajain" target="_blank" rel="noopener noreferrer">
    <span className="social-icon" style={{
      color: "white",
      fontSize: "24px",
      marginRight: "9px"
    }}>⌘</span>
    GitHub
  </a>
 <br />
  <a href="https://leetcode.com/u/Aniya_Jain" target="_blank" rel="noopener noreferrer">
    <span className="social-icon" style={{
      color: "white",
      fontSize: "24px",
      marginRight: "9px"
    }}>⚡</span>
    LeetCode
  </a>
 <br />
  <a href="https://www.geeksforgeeks.org/user/aniyajavggy/" target="_blank" rel="noopener noreferrer">
    <span className="social-icon" style={{
      color: "white",
      fontSize: "24px",
      marginRight: "9px"
    }}>❖</span>
    GeeksforGeeks
  </a>
  <br />

  <a href="https://www.hackerrank.com/aniyajain204" target="_blank" rel="noopener noreferrer">
    <span className="social-icon" style={{
      color: "white",
      fontSize: "24px",
      marginRight: "9px"
    }}>★</span>
    HackerRank
  </a>
</div>

    </section>
  );
}
