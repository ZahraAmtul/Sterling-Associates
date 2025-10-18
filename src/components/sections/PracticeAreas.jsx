import React from 'react';
import SectionTitle from '../common/SectionTitle';
import PracticeAreaCard from '../cards/PracticeAreaCard';
import { practiceAreasData } from '../../data/practiceAreasData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const PracticeAreas = () => {
  const [ref, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="practice" className="practice-areas" ref={ref}>
      <div className="container">
        <SectionTitle 
          title="Practice Areas"
          subtitle="Comprehensive legal services across diverse practice areas, delivered with precision and expertise"
          align="center"
        />
        
        <div className="practice-areas__grid">
          {practiceAreasData.map((area, index) => (
            <PracticeAreaCard
              key={area.id}
              icon={area.icon}
              title={area.title}
              description={area.description}
              services={area.services}
              link={area.link}
              delay={index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="practice-areas__cta">
          <h3 className="practice-areas__cta-title">
            Need Legal Assistance?
          </h3>
          <p className="practice-areas__cta-text">
            Our experienced attorneys are ready to help you navigate your legal challenges.
          </p>
          <button className="btn btn--primary">
            Schedule a Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;