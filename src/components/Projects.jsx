import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Keyboard,
  A11y,
  Mousewheel,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./Projects.css";

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: "Fashion E-commerce Store",
      description:
        "Custom Shopify fashion store with advanced product filtering, wishlist functionality, and checkout optimization.",
      image: "👗",
      technologies: [
        "Shopify",
        "Liquid",
        "HTML/CSS",
        "JavaScript",
        "Bootstrap",
      ],
      details:
        "Built a complete fashion e-commerce platform with custom theme development, advanced filtering system, and seamless checkout experience.",
      projectUrl: "#",
    },
    {
      id: 2,
      title: "Electronics Store Redesign",
      description:
        "Complete theme redesign for electronics retailer with performance optimization and mobile-first approach.",
      image: "💻",
      technologies: [
        "Shopify Theme",
        "Performance Optimization",
        "Responsive Design",
        "CSS",
      ],
      details:
        "Redesigned existing theme with focus on performance metrics, achieving 95+ Lighthouse score.",
      projectUrl: "#",
    },
    {
      id: 3,
      title: "Beauty Product Marketplace",
      description:
        "Multi-vendor Shopify store with custom admin panel for inventory management.",
      image: "💄",
      technologies: ["Shopify Liquid", "Admin API", "JavaScript", "REST APIs"],
      details:
        "Developed multi-vendor marketplace with custom admin dashboard.",
      projectUrl: "#",
    },
    {
      id: 4,
      title: "Subscription Box Platform",
      description:
        "Shopify subscription store with recurring payment setup and customer dashboard.",
      image: "📦",
      technologies: ["Shopify Plus", "Payment API", "Liquid", "JavaScript"],
      details:
        "Created subscription-based store with recurring billing and order automation.",
      projectUrl: "#",
    },
    {
      id: 5,
      title: "Marketplace Integration",
      description:
        "Integrated Shopify with Instagram, Facebook Catalog, and Pinterest.",
      image: "🌐",
      technologies: ["Shopify API", "Social Integration", "JavaScript"],
      details: "Enabled multi-channel selling with real-time inventory sync.",
      projectUrl: "#",
    },
    {
      id: 6,
      title: "High-Performance Store",
      description: "Optimized Shopify store achieving 99+ Lighthouse score.",
      image: "⚡",
      technologies: ["Performance Optimization", "SEO", "Liquid", "CDN"],
      details:
        "Advanced performance tuning with lazy loading and caching strategies.",
      projectUrl: "#",
    },
  ];

  const [hoveredId, setHoveredId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">
          Featured Projects
        </h2>

        <div className="projects-grid">
          <Swiper
            modules={[Navigation, Pagination, Keyboard, A11y, Mousewheel]}
            spaceBetween={24}
            grabCursor
            keyboard={{ enabled: true }}
            mousewheel={{ forceToAxis: true }}
            pagination={{
              clickable: true,
              el: ".slider-dots",
              bulletClass: "dot",
              bulletActiveClass: "active",
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              480: { slidesPerView: 1.5 },
              768: { slidesPerView: 2.5 },
              1200: { slidesPerView: 3 },
              1400: { slidesPerView: 4 },
            }}
            className="projects-slider"
          >
            {projectsData.map((project) => (
              <SwiperSlide key={project.id}>
                <article
                  className={`project-card ${
                    hoveredId === project.id ? "hovered" : ""
                  }`}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="project-image-container">
                    <div className="project-image">{project.image}</div>
                  </div>

                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <button
                      className="view-project-link"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View details for ${project.title}`}
                    >
                      View Project →
                    </button>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="slider-dots" />
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="modal-content">
              <div className="modal-image">
                <span className="modal-image-emoji">
                  {selectedProject.image}
                </span>
              </div>

              <div className="modal-details">
                <h2>{selectedProject.title}</h2>
                <p className="modal-description">
                  {selectedProject.description}
                </p>

                <p>{selectedProject.details}</p>

                <div className="modal-section">
                  <h3>Technologies Used</h3>
                  <div className="tech-list">
                    {selectedProject.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-item">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={selectedProject.projectUrl}
                  className="modal-button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Project →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
