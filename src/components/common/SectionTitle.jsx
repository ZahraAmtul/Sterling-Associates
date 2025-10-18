import React from 'react';

const SectionTitle = ({ 
  title, 
  subtitle, 
  highlight, 
  align = 'center', 
  light = false,
  className = '' 
}) => {
  return (
    <div className={`section-title section-title--${align} ${light ? 'section-title--light' : ''} ${className}`}>
      <h2 className="section-title__main">
        {title}{' '}
        {highlight && (
          <span className="section-title__highlight">{highlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className="section-title__subtitle">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionTitle;