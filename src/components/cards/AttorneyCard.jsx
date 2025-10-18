import React, { useState } from 'react';
import { Mail, Phone, Linkedin } from 'lucide-react';

const AttorneyCard = ({ 
  name, 
  role, 
  image, 
  bio, 
  email, 
  phone, 
  linkedin, 
  education, 
  expertise, 
  delay, 
  isVisible 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`attorney-card ${isVisible ? 'attorney-card--visible' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="attorney-card__image-container">
        <img 
          src={image} 
          alt={name} 
          className="attorney-card__image"
          loading="lazy"
        />
        
        {/* Hover Overlay */}
        <div className={`attorney-card__overlay ${isHovered ? 'attorney-card__overlay--visible' : ''}`}>
          <div className="attorney-card__overlay-content">
            <p className="attorney-card__bio">{bio}</p>
            
            {expertise && expertise.length > 0 && (
              <div className="attorney-card__expertise">
                <h4 className="attorney-card__expertise-title">Expertise</h4>
                <ul className="attorney-card__expertise-list">
                  {expertise.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="attorney-card__contact">
              {email && (
                <a href={`mailto:${email}`} className="attorney-card__contact-link" aria-label="Email">
                  <Mail className="w-4 h-4" />
                </a>
              )}
              {phone && (
                <a href={`tel:${phone}`} className="attorney-card__contact-link" aria-label="Phone">
                  <Phone className="w-4 h-4" />
                </a>
              )}
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="attorney-card__contact-link" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="attorney-card__info">
        <h4 className="attorney-card__name">{name}</h4>
        <p className="attorney-card__role">{role}</p>
        {education && <p className="attorney-card__education">{education}</p>}
      </div>
    </div>
  );
};

export default AttorneyCard;