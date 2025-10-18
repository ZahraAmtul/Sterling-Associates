import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const PracticeAreaCard = ({ 
  icon: Icon, 
  title, 
  description, 
  services, 
  link, 
  delay, 
  isVisible 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`practice-card ${isVisible ? 'practice-card--visible' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="practice-card__icon">
        <Icon className={`practice-card__icon-svg ${isHovered ? 'practice-card__icon-svg--hover' : ''}`} />
      </div>
      
      <h3 className="practice-card__title">{title}</h3>
      <p className="practice-card__description">{description}</p>
      
      {services && services.length > 0 && (
        <ul className="practice-card__services">
          {services.slice(0, 3).map((service, index) => (
            <li key={index} className="practice-card__service">
              {service}
            </li>
          ))}
        </ul>
      )}
      
      <a href={link} className="practice-card__link">
        <span>Learn More</span>
        <ArrowRight className="practice-card__link-icon" />
      </a>
    </div>
  );
};

export default PracticeAreaCard;