import React from "react";
import "./Footer.css";

// Footer component
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Portfolio</h3>
              <p>
                Shopify Frontend Developer creating stunning e-commerce
                experiences.
              </p>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <a href="#home">Home</a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#skills">Skills</a>
                </li>
                <li>
                  <a href="#projects">Projects</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Connect</h4>
              <ul>
                <li>
                  <a
                    href="https://github.com/chetna2711"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/chetna-kanak/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/chetu_2711/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.threads.com/@chetu_2711"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Threads
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li>
                  <a href="#services">Shopify Theme Development</a>
                </li>
                <li>
                  <a href="#services">Liquid Customization</a>
                </li>
                <li>
                  <a href="#services">Admin Customization</a>
                </li>
                <li>
                  <a href="#services">Performance Optimization</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {currentYear} <strong>Chetna Kanak</strong>. All rights reserved.
        </p>
      </div>{" "}
    </footer>
  );
};

export default Footer;
