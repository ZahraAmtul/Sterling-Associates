import React, { useState } from 'react';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    practiceArea: '',
    urgency: 'normal',
    message: '',
    preferredContact: 'email',
    consent: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const practiceAreas = [
    'Corporate Law',
    'Litigation',
    'Intellectual Property',
    'Employment Law',
    'Real Estate',
    'Tax Law',
    'Family Law',
    'Criminal Defense',
    'Other'
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number is invalid';
    }

    if (!formData.practiceArea) {
      newErrors.practiceArea = 'Please select a practice area';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }

    if (!formData.consent) {
      newErrors.consent = 'You must agree to the privacy policy';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        practiceArea: '',
        urgency: 'normal',
        message: '',
        preferredContact: 'email',
        consent: false
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h3 className="contact-form__title">Request a Consultation</h3>
      
      {/* Name Field */}
      <div className="contact-form__group">
        <label htmlFor="name" className="contact-form__label">
          Full Name <span className="required">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`contact-form__input ${errors.name ? 'contact-form__input--error' : ''}`}
          placeholder="John Doe"
        />
        {errors.name && (
          <span className="contact-form__error">
            <AlertCircle className="w-4 h-4" /> {errors.name}
          </span>
        )}
      </div>

      {/* Email Field */}
      <div className="contact-form__group">
        <label htmlFor="email" className="contact-form__label">
          Email Address <span className="required">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`contact-form__input ${errors.email ? 'contact-form__input--error' : ''}`}
          placeholder="john@example.com"
        />
        {errors.email && (
          <span className="contact-form__error">
            <AlertCircle className="w-4 h-4" /> {errors.email}
          </span>
        )}
      </div>

      {/* Phone Field */}
      <div className="contact-form__group">
        <label htmlFor="phone" className="contact-form__label">
          Phone Number <span className="required">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`contact-form__input ${errors.phone ? 'contact-form__input--error' : ''}`}
          placeholder="(555) 123-4567"
        />
        {errors.phone && (
          <span className="contact-form__error">
            <AlertCircle className="w-4 h-4" /> {errors.phone}
          </span>
        )}
      </div>

      {/* Company Field */}
      <div className="contact-form__group">
        <label htmlFor="company" className="contact-form__label">
          Company/Organization
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="contact-form__input"
          placeholder="Acme Corp (Optional)"
        />
      </div>

      {/* Practice Area Field */}
      <div className="contact-form__group">
        <label htmlFor="practiceArea" className="contact-form__label">
          Legal Matter <span className="required">*</span>
        </label>
        <select
          id="practiceArea"
          name="practiceArea"
          value={formData.practiceArea}
          onChange={handleChange}
          className={`contact-form__select ${errors.practiceArea ? 'contact-form__select--error' : ''}`}
        >
          <option value="">Select Practice Area</option>
          {practiceAreas.map(area => (
            <option key={area} value={area}>{area}</option>
          ))}
        </select>
        {errors.practiceArea && (
          <span className="contact-form__error">
            <AlertCircle className="w-4 h-4" /> {errors.practiceArea}
          </span>
        )}
      </div>

      {/* Urgency Field */}
      <div className="contact-form__group">
        <label className="contact-form__label">Urgency Level</label>
        <div className="contact-form__radio-group">
          <label className="contact-form__radio">
            <input
              type="radio"
              name="urgency"
              value="normal"
              checked={formData.urgency === 'normal'}
              onChange={handleChange}
            />
            <span>Normal</span>
          </label>
          <label className="contact-form__radio">
            <input
              type="radio"
              name="urgency"
              value="urgent"
              checked={formData.urgency === 'urgent'}
              onChange={handleChange}
            />
            <span>Urgent</span>
          </label>
          <label className="contact-form__radio">
            <input
              type="radio"
              name="urgency"
              value="emergency"
              checked={formData.urgency === 'emergency'}
              onChange={handleChange}
            />
            <span>Emergency</span>
          </label>
        </div>
      </div>

      {/* Message Field */}
      <div className="contact-form__group">
        <label htmlFor="message" className="contact-form__label">
          Message <span className="required">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          className={`contact-form__textarea ${errors.message ? 'contact-form__textarea--error' : ''}`}
          placeholder="Please describe your legal matter..."
        />
        {errors.message && (
          <span className="contact-form__error">
            <AlertCircle className="w-4 h-4" /> {errors.message}
          </span>
        )}
      </div>

      {/* Preferred Contact Method */}
      <div className="contact-form__group">
        <label className="contact-form__label">Preferred Contact Method</label>
        <div className="contact-form__radio-group">
          <label className="contact-form__radio">
            <input
              type="radio"
              name="preferredContact"
              value="email"
              checked={formData.preferredContact === 'email'}
              onChange={handleChange}
            />
            <span>Email</span>
          </label>
          <label className="contact-form__radio">
            <input
              type="radio"
              name="preferredContact"
              value="phone"
              checked={formData.preferredContact === 'phone'}
              onChange={handleChange}
            />
            <span>Phone</span>
          </label>
        </div>
      </div>

      {/* Consent Checkbox */}
      <div className="contact-form__group">
        <label className="contact-form__checkbox">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
          />
          <span>
            I agree to the <a href="/privacy">Privacy Policy</a> and consent to being contacted about my inquiry. <span className="required">*</span>
          </span>
        </label>
        {errors.consent && (
          <span className="contact-form__error">
            <AlertCircle className="w-4 h-4" /> {errors.consent}
          </span>
        )}
      </div>

      {/* Submit Button */}
      <button 
        type="submit" 
        className="contact-form__submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <span className="spinner"></span>
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Submit Consultation Request
          </>
        )}
      </button>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="contact-form__success">
          <CheckCircle className="w-5 h-5" />
          Thank you for your inquiry. We will contact you within 24 hours.
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div className="contact-form__error-message">
          <AlertCircle className="w-5 h-5" />
          An error occurred. Please try again or call us directly.
        </div>
      )}
    </form>
  );
};

export default ContactForm;