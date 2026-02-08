import React from "react";
import "./About.css";

// About section with fade-up animation on scroll
const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">
          About Me
        </h2>

        <div className="about-content">
          <div className="about-text" data-aos="fade-up" data-aos-delay="100">
            <p>
              I'm a passionate Shopify frontend developer with 1+ year of
              hands-on experience creating custom themes and optimizing
              e-commerce platforms. I specialize in Liquid templating,
              responsive design, and Shopify admin customization.
            </p>
            <p>
              I love transforming design ideas into fully functional Shopify
              stores with seamless user experiences. My expertise includes theme
              development, customization, and ensuring pixel-perfect
              implementations across all devices.
            </p>
            <p>
              My journey in Shopify development has equipped me with deep
              knowledge of best practices, performance optimization, and
              creating solutions that drive business growth for e-commerce
              brands.
            </p>
          </div>

          <div className="about-stats" data-aos="fade-up" data-aos-delay="200">
            <div className="stat-card">
              <h3>1+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-card">
              <h3>3</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-card">
              <h3>3</h3>
              <p>Stores Launched</p>
            </div>
            <div className="stat-card">
              <h3>∞</h3>
              <p>Learning Journey</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
