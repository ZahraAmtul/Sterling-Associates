import React from 'react';
import { aboutData } from '../../data/aboutData';
import SectionTitle from '../common/SectionTitle';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const AboutSection = () => {
  const [ref, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="container">
        <div className="about-section__grid">
          <div className={`about-section__content ${isVisible ? 'fade-in-up' : ''}`}>
            <SectionTitle 
              title="A Legacy of"
              highlight="Excellence"
              align="left"
            />
            <div className="about-section__text">
              <p>{aboutData.description}</p>
              <p>{aboutData.mission}</p>
            </div>
            
            {/* Stats Grid */}
            <div className="about-section__stats">
              {aboutData.stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-card__value">{stat.value}</div>
                  <div className="stat-card__label">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Values */}
            <div className="about-section__values">
              <h3 className="about-section__values-title">Our Core Values</h3>
              <div className="values-grid">
                {aboutData.values.map((value, index) => (
                  <div key={index} className="value-item">
                    <value.icon className="value-item__icon" />
                    <h4 className="value-item__title">{value.title}</h4>
                    <p className="value-item__description">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className={`about-section__image ${isVisible ? 'scale-in' : ''}`}>
            <img 
              src="https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800" 
              alt="Law Library" 
              className="about-section__img"
              loading="lazy"
            />
            <div className="about-section__image-overlay" />
            
            {/* Featured Quote */}
            <div className="about-section__quote">
              <blockquote>
                "Justice is the constant and perpetual will to allot to every man his due."
                <cite>- Domitus Ulpianus</cite>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="about-section__awards">
          <h3 className="about-section__awards-title">Awards & Recognition</h3>
          <div className="awards-grid">
            {aboutData.awards.map((award, index) => (
              <div key={index} className="award-item">
                <img 
                  src={award.logo} 
                  alt={award.name}
                  className="award-item__logo"
                />
                <span className="award-item__name">{award.name}</span>
                <span className="award-item__year">{award.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;