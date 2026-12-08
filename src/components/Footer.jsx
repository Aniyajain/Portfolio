// import React from "react";
// import "./Footer.css";

// export default function Footer() {
//   return (
//     <footer className="footer">
//       <p>
//         © 2025 <strong>Aniya Jain</strong> | Designed with ❤️ using React
//       </p>

//       <div className="footer-icons">
//         <a
//           href="https://linkedin.com/in/aniya-jain-2467a3295"
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="LinkedIn"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="currentColor"
//             viewBox="0 0 24 24"
//             width="24"
//             height="24"
//           >
//             <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.7-2 3.5-2 3.8 0 4.5 2.5 4.5 5.8V24h-4v-7c0-1.7 0-3.9-2.5-3.9S8 15 8 16.8V24H4V8h3.8z"/>
//           </svg>
//         </a>

//         <a
//           href="https://github.com/aniya-jain"
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="GitHub"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="currentColor"
//             viewBox="0 0 24 24"
//             width="24"
//             height="24"
//           >
//             <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.6-.8 1.6-.8.9-1.6 2.4-1.1 3-.9.1-.7.4-1.1.7-1.4-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.4 1.1-3.2-.1-.3-.5-1.5.1-3.2 0 0 .9-.3 3 .1.9-.3 1.9-.5 2.9-.5s2 .2 2.9.5c2.1-.4 3-.1 3-.1.6 1.7.2 2.9.1 3.2.7.9 1.1 1.9 1.1 3.2 0 4.4-2.7 5.4-5.3 5.7.4.3.8.9.8 1.8v2.7c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.65 18.35.5 12 .5z"/>
//           </svg>
//         </a>

//         <a
//           href="mailto:aniyajain2@gmail.com"
//           aria-label="Email"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="currentColor"
//             viewBox="0 0 24 24"
//             width="24"
//             height="24"
//           >
//             <path d="M12 13.065L.5 5.5V18.5H23.5V5.5L12 13.065zM12 11.064L23.5 3.5H.5L12 11.064z"/>
//           </svg>
//         </a>
//       </div>
//     </footer>
//   );
// }



import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © 2026 <strong>Aniya Jain</strong> | Designed with ❤️ using React
      </p>

      <div className="footer-icons">
        <a
          href="https://linkedin.com/in/aniya-jain-2467a3295"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <i className="fab fa-linkedin"></i>
        </a>

        <a
          href="https://github.com/Aniyajain"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <i className="fab fa-github"></i>
        </a>

        <a
          href="https://leetcode.com/u/Aniya_Jain"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LeetCode"
        >
          <i className="fas fa-code"></i>
        </a>

        <a
          href="https://www.hackerrank.com/aniyajain204"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="HackerRank"
        >
          <i className="fas fa-star"></i>
        </a>

        <a
          href="mailto:aniyajain2@gmail.com"
          aria-label="Email"
        >
          <i className="fas fa-envelope"></i>
        </a>
      </div>
    </footer>
  );
}
