import React, { useEffect, useState } from 'react';
import { FaPlayCircle } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Wycherley",
      subtitle: "International School",
      description: "The first school in Sri Lanka to follow the Cambridge Curriculum.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920"
    },
    {
      title: "Wycherley",
      subtitle: "Education",
      description: "100% pass rate with 86% achieving A's & B's in Cambridge examinations.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920"
    },
    {
      title: "Wycherley",
      subtitle: "Future Leaders",
      description: "40 years of academic excellence and tradition.",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1920"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="hero-overlay"></div>
        </div>
      ))}

      <div className="hero-content">
        <div className="container">
          <div className="hero-text animate-fade-in">
            <span className="hero-subtitle">{slides[currentSlide].subtitle}</span>
            <h1 className="hero-title">{slides[currentSlide].title}</h1>
            <p className="hero-description">{slides[currentSlide].description}</p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Discover More</button>
              <button className="btn btn-white">
                <FaPlayCircle /> Watch Video
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="hero-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
