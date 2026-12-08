// import React, { useState, useEffect } from "react";
// import "./Navbar.css";

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [theme, setTheme] = useState("dark");
//   const [scrolled, setScrolled] = useState(false);

//   // Apply theme to <body>
//   useEffect(() => {
//     document.body.setAttribute("data-theme", theme);
//   }, [theme]);

//   // Detect scroll for fade effect
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 50) setScrolled(true);
//       else setScrolled(false);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Smooth scroll to section
//   const handleScrollTo = (id) => {
//     const el = document.getElementById(id);
//     if (el) {
//       el.scrollIntoView({ behavior: "smooth" });
//       setMenuOpen(false);
//     }
//   };

//   return (
//     <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
//       {/* Logo */}
//       <div className="logo">Aniya Jain</div>

//       {/* Nav Links */}
//       <div className={`nav-links ${menuOpen ? "open" : ""}`}>
//         <a onClick={() => handleScrollTo("home")}>Home</a>
//         <a onClick={() => handleScrollTo("about")}>About</a>
//         <a onClick={() => handleScrollTo("projects")}>Projects</a>
//         <a onClick={() => handleScrollTo("skills")}>Skills</a>
//         <a onClick={() => handleScrollTo("contact")}>Contact</a>
//       </div>

//       {/* Theme Toggle */}
//       <button
//         className="theme-toggle"
//         onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
//       >
//         {theme === "dark" ? "🌞" : "🌙"}
//       </button>

//       {/* Mobile Menu Toggle */}
//       <div
//         className={`menu-toggle ${menuOpen ? "active" : ""}`}
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         <span></span>
//         <span></span>
//         <span></span>
//       </div>
//     </nav>
//   );
// }

import React, { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);

  // Apply theme to body
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  // Toggle theme
  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "dark" ? "light" : "dark"
    );
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div
        className="logo"
        onClick={() => handleScrollTo("home")}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleScrollTo("home");
          }
        }}
      >
        Aniya Jain
      </div>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a href="#home" onClick={(e) => { e.preventDefault(); handleScrollTo("home"); }}>Home</a>
        <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollTo("about"); }}>About</a>
        <a href="#projects" onClick={(e) => { e.preventDefault(); handleScrollTo("projects"); }}>Projects</a>
        <a href="#skills" onClick={(e) => { e.preventDefault(); handleScrollTo("skills"); }}>Skills</a>
        <a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollTo("contact"); }}>Contact</a>
      </div>

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title="Toggle theme"
      >
        {theme === "dark" ? "🌞" : "🌙"}
      </button>

      <button
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        type="button"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
