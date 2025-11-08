/**
 * Contact section component
 * Follows Single Responsibility Principle - handles only contact form
 * Uses custom hook for form logic (Dependency Inversion)
 */

import { useContactForm } from '../../../hooks/useContactForm';
import { Section } from '../../ui/Section';
import { Button } from '../../ui/Button';
import { CONTACT_INFO } from '../../../utils/constants';
import { useCarModifications } from '../../../hooks/useCarModifications';
import './Contact.css';

/**
 * Contact section with form and information
 */
export const Contact = () => {
  const {
    formData,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    handleSubmit
  } = useContactForm();

  const { modifications } = useCarModifications();

  return (
    <Section
      id="contact"
      title="Get In Touch"
      subtitle="Let's Transform Your Vehicle"
      backgroundColor="light"
    >
      <div className="contact__container">
        <div className="contact__info">
          <h3 className="contact__info-title">Contact Information</h3>
          <div className="contact__info-item">
            <strong>Phone:</strong>
            <a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
          </div>
          <div className="contact__info-item">
            <strong>Email:</strong>
            <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
          </div>
          <div className="contact__info-item">
            <strong>Address:</strong>
            <span>{CONTACT_INFO.address}</span>
          </div>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__form-group">
            <label htmlFor="name" className="contact__form-label">
              Name *
            </label>
            <input
              type="text"
              id="name"
              className={`contact__form-input ${errors.name ? 'contact__form-input--error' : ''}`}
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Your name"
            />
            {errors.name && (
              <span className="contact__form-error">{errors.name}</span>
            )}
          </div>

          <div className="contact__form-group">
            <label htmlFor="email" className="contact__form-label">
              Email *
            </label>
            <input
              type="email"
              id="email"
              className={`contact__form-input ${errors.email ? 'contact__form-input--error' : ''}`}
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="your.email@example.com"
            />
            {errors.email && (
              <span className="contact__form-error">{errors.email}</span>
            )}
          </div>

          <div className="contact__form-group">
            <label htmlFor="phone" className="contact__form-label">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              className="contact__form-input"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div className="contact__form-group">
            <label htmlFor="modificationType" className="contact__form-label">
              Modification Type
            </label>
            <select
              id="modificationType"
              className="contact__form-input"
              value={formData.modificationType}
              onChange={(e) => handleChange('modificationType', e.target.value)}
            >
              <option value="">Select a service</option>
              {modifications.map(mod => (
                <option key={mod.id} value={mod.name}>
                  {mod.name}
                </option>
              ))}
            </select>
          </div>

          <div className="contact__form-group">
            <label htmlFor="message" className="contact__form-label">
              Message *
            </label>
            <textarea
              id="message"
              className={`contact__form-input contact__form-textarea ${errors.message ? 'contact__form-input--error' : ''}`}
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Tell us about your project..."
              rows={5}
            />
            {errors.message && (
              <span className="contact__form-error">{errors.message}</span>
            )}
          </div>

          {submitStatus === 'success' && (
            <div className="contact__form-success">
              Thank you! We'll get back to you soon.
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="contact__form-error-message">
              Something went wrong. Please try again.
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="large"
            disabled={isSubmitting}
            className="contact__form-submit"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </div>
    </Section>
  );
};

