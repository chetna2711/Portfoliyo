import React, { useEffect, useState, useRef } from "react";
import "./Services.css";

// Services section with responsive slider
const Services = () => {
  const servicesData = [
    {
      id: 1,
      title: "Shopify Theme Development",
      description:
        "Custom Shopify theme development from scratch with responsive design and best practices.",
      icon: "🎨",
    },
    {
      id: 2,
      title: "Liquid Customization",
      description:
        "Advanced Shopify Liquid templating for custom features, product pages, and checkout customization.",
      icon: "💧",
    },
    {
      id: 3,
      title: "Shopify Admin Customization",
      description:
        "Custom admin dashboard enhancements and workflow optimizations using Shopify Admin API.",
      icon: "⚙️",
    },
    {
      id: 4,
      title: "Theme Customization",
      description:
        "Comprehensive customization of existing Shopify themes to match your brand identity.",
      icon: "🎭",
    },
    {
      id: 5,
      title: "Performance Optimization",
      description:
        "Store speed optimization, image optimization, and performance tuning for better conversions.",
      icon: "⚡",
    },
    {
      id: 6,
      title: "Mobile Optimization",
      description:
        "Responsive design and mobile-first optimization for excellent user experience on all devices.",
      icon: "📱",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);
  const [touchStart, setTouchStart] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      let n = 3;
      if (w <= 480) n = 1;
      else if (w <= 768) n = 1;
      else if (w <= 1200) n = 2;
      else n = 3;
      setItemsPerSlide(n);
      setCurrentSlide((prev) => {
        const total = Math.ceil(servicesData.length / n);
        return Math.min(prev, Math.max(0, total - 1));
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const totalSlides = Math.ceil(servicesData.length / itemsPerSlide);

  const next = () => setCurrentSlide((s) => (s + 1) % totalSlides);
  const prev = () =>
    setCurrentSlide((s) => (s - 1 + totalSlides) % totalSlides);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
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
      if (diff > 0) next();
      else prev();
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
      if (diff > 0) next();
      else prev();
    }
    setIsDragging(false);
    setTouchStart(null);
  };

  const start = currentSlide * itemsPerSlide;
  const visible = servicesData.slice(start, start + itemsPerSlide);

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">
          Services
        </h2>

        <div className="services-slider-wrap">
          <button
            className="slider-btn prev-btn"
            onClick={prev}
            aria-label="Previous services"
          >
            ❮
          </button>

          <div
            className="services-slider"
            ref={sliderRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={() => setIsDragging(false)}
            style={{ cursor: isDragging ? "grabbing" : "grab" }}
          >
            {visible.map((service, idx) => (
              <div className="service-card" key={service.id} data-index={idx}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>

          <button
            className="slider-btn next-btn"
            onClick={next}
            aria-label="Next services"
          >
            ❯
          </button>
        </div>

        <div className="slider-dots">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              className={`dot ${i === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
