/**
 * Header component with navigation
 * Follows Single Responsibility Principle - handles only header/navigation
 */

import { useState, useEffect } from 'react';
import { Button } from '../../ui/Button';
import { NAVIGATION_ITEMS, BRAND_NAME } from '../../../utils/constants';
import './Header.css';

/**
 * Header component with sticky navigation
 */
export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container">
        <div className="header__logo">
          <span className="header__logo-text">{BRAND_NAME}</span>
        </div>

        <nav className={`header__nav ${isMobileMenuOpen ? 'header__nav--open' : ''}`}>
          {NAVIGATION_ITEMS.map(item => (
            <a
              key={item.id}
              href={item.href}
              className="header__nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button
          variant="primary"
          size="medium"
          onClick={() => handleNavClick('#contact')}
          className="header__cta"
        >
          Get Quote
        </Button>

        <button
          className="header__mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

