import React from "react";
import "./Hero.css";

// Hero section with animated title and CTA
const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Chetna Kanak</span>
          </h1>
          <p className="hero-subtitle">Shopify Frontend Developer</p>
          <p className="hero-description">
            Specialized in creating custom Shopify themes, liquid development,
            and admin panel customization. Turning ideas into beautiful,
            functional e-commerce experiences with over 1 year of expertise.
          </p>

          <button
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="cta-button"
          >
            Get In Touch
          </button>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <div className="avatar">👩‍💻</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
