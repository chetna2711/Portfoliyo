import React, { useState, useEffect, useRef } from "react";
import "./Projects.css";

// Projects section with card hover effects and staggered animations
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
      tags: ["Shopify", "Liquid", "Custom Theme"],
      link: "#",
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
        "Redesigned existing theme with focus on performance metrics, achieving 95+ Lighthouse score with optimized images and lazy loading.",
      projectUrl: "#",
      tags: ["Shopify Theme", "Performance", "Bootstrap"],
      link: "#",
    },
    {
      id: 3,
      title: "Beauty Product Marketplace",
      description:
        "Multi-vendor Shopify store with custom admin panel for inventory management and product catalog system.",
      image: "💄",
      technologies: [
        "Shopify Liquid",
        "Admin API",
        "JavaScript",
        "REST APIs",
        "Database",
      ],
      details:
        "Developed multi-vendor marketplace with custom admin dashboard for real-time inventory tracking and vendor management.",
      projectUrl: "#",
      tags: ["Shopify Liquid", "Admin API", "Database"],
      link: "#",
    },
    {
      id: 4,
      title: "Subscription Box Platform",
      description:
        "Shopify subscription store with recurring payment setup, customer dashboard, and order management.",
      image: "📦",
      technologies: [
        "Shopify Plus",
        "Payment API",
        "Liquid",
        "JavaScript",
        "Customer Data",
      ],
      details:
        "Created subscription-based store with recurring billing, customer account management, and automated recurring orders.",
      projectUrl: "#",
      tags: ["Shopify Plus", "Payment API", "Liquid"],
      link: "#",
    },
    {
      id: 5,
      title: "Marketplace Integration",
      description:
        "Shopify store integrated with Instagram Shop, Facebook Catalog, and Pinterest buyable pins for multi-channel selling.",
      image: "🌐",
      technologies: [
        "Shopify API",
        "Social Integration",
        "JavaScript",
        "Meta APIs",
        "Pinterest API",
      ],
      details:
        "Integrated Shopify store with multiple social commerce platforms enabling seamless multi-channel selling and inventory sync.",
      projectUrl: "#",
      tags: ["Shopify API", "Social Integration", "JavaScript"],
      link: "#",
    },
    {
      id: 6,
      title: "High-Performance Store",
      description:
        "Optimized Shopify store achieving 99+ Google Lighthouse score with lazy loading, image optimization, and CDN integration.",
      image: "⚡",
      technologies: [
        "Performance Optimization",
        "SEO",
        "Liquid",
        "Image Optimization",
        "CDN",
      ],
      details:
        "Performance-optimized Shopify store with advanced image delivery, caching strategies, and code splitting achieving peak performance.",
      projectUrl: "#",
      tags: ["Performance Optimization", "SEO", "Liquid"],
      link: "#",
    },
  ];

  const [hoveredId, setHoveredId] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);
  const [touchStart, setTouchStart] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    const updateItemsPerSlide = () => {
      const w = window.innerWidth;
      let n = 3;
      if (w <= 480) n = 1;
      else if (w <= 768) n = 1;
      else if (w <= 1200) n = 2;
      else n = 3;
      setItemsPerSlide(n);
    };

    updateItemsPerSlide();
    window.addEventListener("resize", updateItemsPerSlide);
    return () => window.removeEventListener("resize", updateItemsPerSlide);
  }, []);

  const totalSlides = Math.ceil(projectsData.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      else if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Touch/Swipe support
  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    setTouchStart(null);
  };

  // Mouse drag support
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setTouchStart(e.clientX);
  };

  const handleMouseUp = (e) => {
    if (!isDragging || !touchStart) return;
    const diff = touchStart - e.clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    setIsDragging(false);
    setTouchStart(null);
  };

  const visibleProjects = projectsData.slice(
    currentSlide * itemsPerSlide,
    (currentSlide + 1) * itemsPerSlide,
  );

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">
          Featured Projects
        </h2>

        <div className="projects-grid">
          <button
            className="slider-btn prev-btn"
            onClick={prevSlide}
            aria-label="Previous projects"
          >
            ❮
          </button>

          <div
            className="projects-slider"
            ref={sliderRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={() => setIsDragging(false)}
            style={{ cursor: isDragging ? "grabbing" : "grab" }}
          >
            {visibleProjects.map((project, index) => (
              <div
                key={project.id}
                className={`project-card ${hoveredId === project.id ? "hovered" : ""}`}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="project-image-container">
                  <div className="project-image">{project.image}</div>
                  <div className="project-overlay">
                    <button
                      className="view-project"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Project
                    </button>
                  </div>
                </div>

                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            className="slider-btn next-btn"
            onClick={nextSlide}
            aria-label="Next projects"
          >
            ❯
          </button>
        </div>

        <div className="slider-dots">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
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

                <div className="modal-full-details">
                  <p>{selectedProject.details}</p>
                </div>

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

                <div className="modal-section">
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
        </div>
      )}
    </section>
  );
};

export default Projects;
