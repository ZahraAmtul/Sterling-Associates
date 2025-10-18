import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ 
  rating, 
  text, 
  author, 
  role, 
  company, 
  image, 
  caseType,
  isActive 
}) => {
  return (
    <div className={`testimonial-card ${isActive ? 'testimonial-card--active' : ''}`}>
      <Quote className="testimonial-card__quote-icon" />
      
      {/* Rating Stars */}
      <div className="testimonial-card__rating">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`testimonial-card__star ${i < rating ? 'testimonial-card__star--filled' : ''}`}
          />
        ))}
      </div>
      
      {/* Testimonial Text */}
      <blockquote className="testimonial-card__text">
        "{text}"
      </blockquote>
      
      {/* Case Type Badge */}
      {caseType && (
        <span className="testimonial-card__case-type">
          {caseType}
        </span>
      )}
      
      {/* Author Information */}
      <div className="testimonial-card__author">
        {image && (
          <img 
            src={image} 
            alt={author}
            className="testimonial-card__author-image"
            loading="lazy"
          />
        )}
        <div className="testimonial-card__author-info">
          <p className="testimonial-card__author-name">{author}</p>
          <p className="testimonial-card__author-role">
            {role} {company && `at ${company}`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;