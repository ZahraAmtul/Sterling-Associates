import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import TestimonialCard from '../cards/TestimonialCard';
import { testimonialsData } from '../../data/testimonialsData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [ref, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true
  });

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isPaused]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="testimonials-section" ref={ref}>
      <div className="container">
        <SectionTitle 
          title="Client Testimonials"
          subtitle="Trusted by leading corporations and individuals for exceptional legal representation"
          align="center"
          light={true}
        />
        
        <div 
          className="testimonials-section__carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Arrows */}
          <button
            onClick={handlePrevious}
            className="testimonials-section__arrow testimonials-section__arrow--left"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={handleNext}
            className="testimonials-section__arrow testimonials-section__arrow--right"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonials */}
          <div className="testimonials-section__slider">
            <div 
              className="testimonials-section__track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonialsData.map((testimonial, index) => (
                <div key={testimonial.id} className="testimonials-section__slide">
                  <TestimonialCard
                    {...testimonial}
                    isActive={index === currentIndex}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Dots Indicator */}
        <div className="testimonials-section__dots">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`testimonials-section__dot ${
                index === currentIndex ? 'testimonials-section__dot--active' : ''
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Client Logos */}
        <div className="testimonials-section__clients">
          <h3 className="testimonials-section__clients-title">
            Trusted By Industry Leaders
          </h3>
          <div className="clients-grid">
            {testimonialsData.map((testimonial) => (
              testimonial.companyLogo && (
                <div key={testimonial.id} className="client-logo">
                  <img 
                    src={testimonial.companyLogo} 
                    alt={testimonial.company}
                    className="client-logo__img"
                  />
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;