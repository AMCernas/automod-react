/**
 * Hero section component
 * Follows Single Responsibility Principle - handles only hero section
 */

import { Button } from '../../ui/Button';
import { BRAND_NAME, BRAND_TAGLINE } from '../../../utils/constants';
import './Hero.css';

/**
 * Hero section with call-to-action
 */
export const Hero = () => {
  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero__overlay"></div>
      <div className="hero__content">
        <h1 className="hero__title">{BRAND_NAME}</h1>
        <p className="hero__tagline">{BRAND_TAGLINE}</p>
        <p className="hero__description">
          Premium car modifications and customizations. From performance tuning to 
          aesthetic enhancements, we transform your vehicle into a masterpiece.
        </p>
        <div className="hero__actions">
          <Button
            variant="primary"
            size="large"
            onClick={handleScrollToContact}
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            size="large"
            onClick={() => {
              const element = document.querySelector('#projects');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            View Projects
          </Button>
        </div>
      </div>
      <div className="hero__scroll-indicator">
        <span>Scroll Down</span>
        <div className="hero__scroll-arrow"></div>
      </div>
    </section>
  );
};

