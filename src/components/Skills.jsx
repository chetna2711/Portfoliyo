import React from "react";
import "./Skills.css";

// Skills section with progress bars and AOS animations
const Skills = () => {
  const skillsData = [
    { name: "HTML", level: 98 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 60 },
    { name: "Bootstrap", level: 68 },
    { name: "Shopify Liquid", level: 70 },
    { name: "Shopify Admin Panel", level: 75 },
    { name: "Theme Customization", level: 96 },
    { name: "Git & GitHub", level: 85 },
    { name: "Postman", level: 90 },
    { name: "Performance & SEO", level: 80 },
    { name: "Store Management", level: 96 },
  ];

  const getIcon = (name) => {
    switch (name) {
      case "HTML":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 384 512"
            width="40"
            height="40"
            fill="currentColor"
          >
            <path d="M0 32l34.9 395.8L192 480l157.1-52.2L384 32H0zm308.2 117.8H124.1l4.1 46.2h175.6l-13.1 147.2L192 370.7l-.2.1-98.7-27.4-6.1-68.6h48.3l3.1 34.7 53.4 14.4 53.5-14.4 5.6-63.1H85.3l-13.4-150.6h249.6l-13.3 54z" />
          </svg>
        );
      case "CSS":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 384 512"
            width="40"
            height="40"
            fill="currentColor"
          >
            <path d="M0 32l34.9 395.8L192 480l157.1-52.2L384 32H0zm308.2 117.8H124.1l4.1 46.2h175.6l-5.4 61.6H128.7l4.2 47.3h160.3l-8.7 97.8L192 370.7l-.2.1-92.4-25.7-6.3-71.2h45.3l3.2 36.2 50.3 13.6 50.4-13.6 5.2-58.2H87.7l-13.4-150.6h249.6l-15.7 49.5z" />
          </svg>
        );
      case "JavaScript":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            width="40"
            height="40"
            fill="currentColor"
          >
            <path d="M0 32v448h448V32H0zm243.8 349.4c0 43.6-25.6 63.6-62.9 63.6-33.7 0-53.2-17.4-63.2-38.5l34.3-20.8c6.6 11.7 12.6 21.6 27.1 21.6 13.8 0 22.6-5.4 22.6-26.5V247.6h42.1v133.8zm99.2 63.6c-39 0-64.3-18.6-76.6-43l34.3-19.8c9 14.7 20.8 25.6 41.5 25.6 17.4 0 28.6-8.7 28.6-20.8 0-14.4-11.4-19.5-30.6-27.9l-10.5-4.5c-30.3-12.9-50.4-29.1-50.4-63.2 0-31.5 24-55.5 61.5-55.5 26.7 0 45.9 9.3 59.7 33.7l-32.8 21c-7.2-12.9-15-18-26.9-18-12.3 0-20.1 7.8-20.1 18 0 12.6 7.8 17.7 25.8 25.5l10.5 4.5c35.7 15.3 55.8 30.9 55.8 66 0 37.8-29.7 58.5-69.8 58.5z" />
          </svg>
        );
      case "Bootstrap":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 118 94"
            width="40"
            height="40"
            fill="currentColor"
          >
            <path d="M24.5 0C11 0 0 11 0 24.5v45C0 83 11 94 24.5 94h69C107 94 118 83 118 69.5v-45C118 11 107 0 93.5 0h-69z" />
            <path
              fill="#fff"
              d="M45.5 20h18.8c11.6 0 19.2 5.2 19.2 14.8 0 7-4.1 11.5-10.2 13.4v.3c7.6 1.6 13.4 6.5 13.4 15.2 0 11.2-9.3 18.3-23.7 18.3H45.5V20zm17.9 24.1c5.2 0 8.5-2.1 8.5-6.4 0-4-2.8-6.1-7.8-6.1h-7.2v12.5h6.5zm1.3 26.6c6 0 9.8-2.4 9.8-7.4 0-4.6-3.3-7.2-9.9-7.2h-7.7v14.6h7.8z"
            />
          </svg>
        );
      case "Shopify Liquid":
        return (
          <svg
            viewBox="0 0 24 24"
            width="36"
            height="36"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 2C9 8 6 9 6 13a6 6 0 0012 0c0-4-3-5-6-11z" />
          </svg>
        );
      case "Shopify Admin Panel":
        return (
          <svg
            viewBox="0 0 24 24"
            width="36"
            height="36"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06A2 2 0 014.28 16.9l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82L4.21 4.28A2 2 0 017 2.45l.06.06a1.65 1.65 0 001.82.33h.09A1.65 1.65 0 0010.5 2V2a2 2 0 014 0v.09c.38.07.73.27 1 .51h.09a1.65 1.65 0 001.82-.33l.06-.06A2 2 0 0119.72 4.1l-.06.06a1.65 1.65 0 00-.33 1.82v.09c.14.38.27.73.51 1h.09a2 2 0 010 4h-.09c-.24.34-.37.69-.51 1z" />
          </svg>
        );
      case "Theme Customization":
        return (
          <svg
            viewBox="0 0 24 24"
            width="36"
            height="36"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 2l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
          </svg>
        );
      case "Git & GitHub":
        return (
          <svg
            viewBox="0 0 24 24"
            width="36"
            height="36"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 3.87 7 11 7 11s7-7.13 7-11c0-3.87-3.13-7-7-7z" />
          </svg>
        );
      case "Postman":
        return (
          <svg
            viewBox="0 0 512 512"
            width="36"
            height="36"
            fill="currentColor"
            aria-hidden
          >
            <path d="M476 3L36 200l275 309L512 68 476 3z" />
          </svg>
        );
      case "Performance & SEO":
        return (
          <svg
            viewBox="0 0 24 24"
            width="36"
            height="36"
            fill="currentColor"
            aria-hidden
          >
            <path d="M3 13h2v8H3zm4-8h2v16H7zm4-2h2v18h-2zm4-2h2v20h-2zm4 4h2v16h-2z" />
          </svg>
        );
      case "Store Management":
        return (
          <svg
            viewBox="0 0 24 24"
            width="36"
            height="36"
            fill="currentColor"
            aria-hidden
          >
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">
          Skills & Expertise
        </h2>

        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <div
              key={index}
              className="skill-card"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="skill-header">
                <span className="skill-icon">{getIcon(skill.name)}</span>
                <h3>{skill.name}</h3>
                <span className="progress-value">{skill.level}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${skill.level}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
