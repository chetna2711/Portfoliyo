import React, { useState } from "react";
import "./Navbar.css";

// Navbar component with smooth scroll navigation
const Navbar = ({ isDarkTheme, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className={`navbar-container ${isMenuOpen ? "menu-open" : ""}`}>
        <button
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <div className="navbar-logo">
          <a href="#home" className="logo-link">
            <span className="logo-text">Portfolio</span>
          </a>
        </div>

        {isMenuOpen && (
          <div
            className={"menu-overlay active"}
            onClick={() => setIsMenuOpen(false)}
          ></div>
        )}

        <ul className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>
          <div className="drawer-header">
            <span className="drawer-logo">Portfolio</span>
            <button
              className="drawer-close"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <li className="navbar-item">
            <button
              onClick={() => handleScroll("home")}
              className="navbar-link"
            >
              Home
            </button>
          </li>
          <li className="navbar-item">
            <button
              onClick={() => handleScroll("about")}
              className="navbar-link"
            >
              About
            </button>
          </li>
          <li className="navbar-item">
            <button
              onClick={() => handleScroll("skills")}
              className="navbar-link"
            >
              Skills
            </button>
          </li>
          <li className="navbar-item">
            <button
              onClick={() => handleScroll("projects")}
              className="navbar-link"
            >
              Projects
            </button>
          </li>
          <li className="navbar-item">
            <button
              onClick={() => handleScroll("contact")}
              className="navbar-link"
            >
              Contact
            </button>
          </li>
        </ul>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          title={isDarkTheme ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkTheme ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
