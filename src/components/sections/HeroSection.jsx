import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import Button from '../common/Button';
import './HeroSection.css';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      {/* Video Background */}
      <div className="hero__video-container">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="hero__video"
        >
          <source 
            src="https://cdn.pixabay.com/vimeo/328940142/office-19045.mp4?width=1280&hash=8f7b8c9a9f8b8c9a9f8b8c9a9f8b8c9a" 
            type="video/mp4" 
          />
          {/* Fallback image for browsers that don't support video */}
          Your browser does not support the video tag.
        </video>
      </div>
      
      {/* Gradient Overlay */}
      <div className="hero__overlay" />
      
      {/* Content */}
      <div className="hero__content">
        <h1 className={`hero__title ${isVisible ? 'hero__title--visible' : ''}`}>
          Excellence in Legal Counsel
        </h1>
        <p className={`hero__subtitle ${isVisible ? 'hero__subtitle--visible' : ''}`}>
          Trusted advisors delivering sophisticated solutions for complex legal challenges
        </p>
        <div className={`hero__cta ${isVisible ? 'hero__cta--visible' : ''}`}>
          <Button variant="primary" size="large">
            Book Consultation
          </Button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="hero__scroll-indicator"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="hero__scroll-icon" />
      </button>
    </section>
  );
};

export default HeroSection;