import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import ContactForm from '../forms/ContactForm';
import { contactData } from '../../data/contactData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const ContactSection = () => {
  const [ref, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="container">
        <SectionTitle 
          title="Get in Touch"
          subtitle="Schedule a consultation with our legal experts"
          align="center"
        />

        <div className="contact-section__grid">
          {/* Contact Information */}
          <div className={`contact-section__info ${isVisible ? 'fade-in-left' : ''}`}>
            <h3 className="contact-section__info-title">Contact Information</h3>
            <p className="contact-section__info-text">
              {contactData.description}
            </p>
            
            <div className="contact-section__details">
              <div className="contact-detail">
                <MapPin className="contact-detail__icon" />
                <div className="contact-detail__content">
                  <h4 className="contact-detail__title">Office Location</h4>
                  <p className="contact-detail__text">
                    {contactData.address.street}<br />
                    {contactData.address.city}, {contactData.address.state} {contactData.address.zip}
                  </p>
                </div>
              </div>

              <div className="contact-detail">
                <Phone className="contact-detail__icon" />
                <div className="contact-detail__content">
                  <h4 className="contact-detail__title">Phone</h4>
                  <p className="contact-detail__text">{contactData.phone}</p>
                  <p className="contact-detail__subtext">24/7 Emergency: {contactData.emergency}</p>
                </div>
              </div>

              <div className="contact-detail">
                <Mail className="contact-detail__icon" />
                <div className="contact-detail__content">
                  <h4 className="contact-detail__title">Email</h4>
                  <p className="contact-detail__text">{contactData.email}</p>
                  <p className="contact-detail__subtext">Response within 24 hours</p>
                </div>
              </div>

              <div className="contact-detail">
                <Clock className="contact-detail__icon" />
                <div className="contact-detail__content">
                  <h4 className="contact-detail__title">Office Hours</h4>
                  <p className="contact-detail__text">
                    Monday - Friday: {contactData.hours.weekday}<br />
                    Saturday: {contactData.hours.saturday}<br />
                    Sunday: {contactData.hours.sunday}
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="contact-section__map">
              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.175605891066!2d-71.05524668454383!3d42.35646507918765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e370a5cb30cc5f%3A0xc53a8e6489686c87!2sOne%20Financial%20Center%2C%20Boston%2C%20MA%2002111!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          
          {/* Contact Form */}
          <div className={`contact-section__form ${isVisible ? 'fade-in-right' : ''}`}>
            <ContactForm />
          </div>
        </div>

        {/* Additional CTAs */}
        <div className="contact-section__additional">
          <div className="additional-cta">
            <h3 className="additional-cta__title">Urgent Legal Matter?</h3>
            <p className="additional-cta__text">
              Our emergency legal team is available 24/7 for urgent matters
            </p>
            <button className="btn btn--outline">Call Emergency Line</button>
          </div>
          <div className="additional-cta">
            <h3 className="additional-cta__title">Virtual Consultations</h3>
            <p className="additional-cta__text">
              We offer secure video consultations for your convenience
            </p>
            <button className="btn btn--outline">Schedule Video Call</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;