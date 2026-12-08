// import React, { useEffect } from "react";
// import { Analytics } from '@vercel/analytics/react';
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import About from "./components/About";
// import Projects from "./components/Projects";
// import Skills from "./components/Skills";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";
// import "./App.css";

// // ✅ Import AOS
// import AOS from "aos";
// import "aos/dist/aos.css";

// export default function App() {
//   // ✅ Initialize AOS
//   useEffect(() => {
//     AOS.init({
//       duration: 1000, // animation duration in milliseconds
//       once: true,     // animate only once when scrolling down
//       offset: 100,    // offset (in px) from the original trigger point
//     });
//   }, []);

//   return (
//     <div>
//       {/* 🔹 Navbar */}
//       <Navbar />

//       {/* 🔹 Hero Section */}
//       <Hero data-aos="fade-down" />

//       {/* 🔹 About Section */}
//       <About data-aos="fade-up" />

//       {/* 🔹 Projects Section */}
//       <Projects data-aos="fade-up" />

//       {/* 🔹 Skills Section */}
//       <Skills data-aos="fade-up" />

//       {/* 🔹 Contact Section */}
//       <Contact data-aos="fade-up" />

//       {/* 🔹 Footer */}
//       <Footer data-aos="fade-up" />
//       <Analytics />
//     </div>
//   );
// }



import React, { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./App.css";

import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <div>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />

      <Analytics />
    </div>
  );
}
