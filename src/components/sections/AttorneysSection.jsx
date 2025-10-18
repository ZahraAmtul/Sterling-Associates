import React, { useState } from 'react';
import SectionTitle from '../common/SectionTitle';
import AttorneyCard from '../cards/AttorneyCard';
import { attorneysData } from '../../data/attorneysData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const AttorneysSection = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [ref, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true
  });

  const departments = [
    { id: 'all', name: 'All Attorneys' },
    { id: 'corporate', name: 'Corporate Law' },
    { id: 'litigation', name: 'Litigation' },
    { id: 'ip', name: 'Intellectual Property' },
    { id: 'employment', name: 'Employment Law' }
  ];

  const filteredAttorneys = selectedDepartment === 'all' 
    ? attorneysData 
    : attorneysData.filter(attorney => attorney.department === selectedDepartment);

  return (
    <section id="attorneys" className="attorneys-section" ref={ref}>
      <div className="container">
        <SectionTitle 
          title="Our Attorneys"
          subtitle="Led by distinguished legal minds with decades of experience and proven track records"
          align="center"
        />

        {/* Department Filter */}
        <div className="attorneys-section__filter">
          {departments.map(dept => (
            <button
              key={dept.id}
              className={`filter-btn ${selectedDepartment === dept.id ? 'filter-btn--active' : ''}`}
              onClick={() => setSelectedDepartment(dept.id)}
            >
              {dept.name}
            </button>
          ))}
        </div>
        
        <div className="attorneys-section__grid">
          {filteredAttorneys.map((attorney, index) => (
            <AttorneyCard
              key={attorney.id}
              {...attorney}
              delay={index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Leadership Message */}
        <div className="attorneys-section__message">
          <div className="message-card">
            <h3 className="message-card__title">A Message from Our Managing Partner</h3>
            <blockquote className="message-card__quote">
              "At Sterling & Associates, we believe that exceptional legal service goes beyond expertise. 
              It's about understanding our clients' unique challenges, providing strategic counsel, and 
              delivering results that exceed expectations. Our team is committed to this standard of 
              excellence in every case we handle."
            </blockquote>
            <div className="message-card__author">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop" 
                alt="Michael Sterling"
                className="message-card__author-img"
              />
              <div>
                <p className="message-card__author-name">Michael Sterling</p>
                <p className="message-card__author-title">Managing Partner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AttorneysSection;