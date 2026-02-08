import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Pagination,
  Keyboard,
  A11y,
  Autoplay,
  Mousewheel,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "./Services.css";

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

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">
          Services
        </h2>

        <div className="services-slider-wrap">
          <Swiper
            modules={[Pagination, Keyboard, A11y, Autoplay, Mousewheel]}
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
            className="services-slider"
          >
            {servicesData.map((service) => (
              <SwiperSlide key={service.id}>
                <article className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Pagination dots */}
        <div className="slider-dots" />
      </div>
    </section>
  );
};

export default Services;
