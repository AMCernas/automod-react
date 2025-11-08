/**
 * Footer component
 * Follows Single Responsibility Principle - handles only footer content
 */

import { SOCIAL_LINKS, BRAND_NAME, CONTACT_INFO } from '../../../utils/constants';
import './Footer.css';

/**
 * Footer component with links and information
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__section">
          <h3 className="footer__title">{BRAND_NAME}</h3>
          <p className="footer__description">
            Premium car modifications and customizations. 
            Transforming your vehicle into a masterpiece.
          </p>
          <div className="footer__social">
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              Facebook
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              Instagram
            </a>
            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              Twitter
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              YouTube
            </a>
          </div>
        </div>

        <div className="footer__section">
          <h4 className="footer__heading">Quick Links</h4>
          <ul className="footer__links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer__section">
          <h4 className="footer__heading">Contact</h4>
          <ul className="footer__contact">
            <li>{CONTACT_INFO.phone}</li>
            <li><a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></li>
            <li>{CONTACT_INFO.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {currentYear} {BRAND_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
};

