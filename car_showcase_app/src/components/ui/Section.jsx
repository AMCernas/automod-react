/**
 * Reusable Section component
 * Follows Single Responsibility Principle - handles only section layout
 * Follows DRY principle - consistent section styling
 */

import PropTypes from 'prop-types';
import { Container } from './Container';
import './Section.css';

/**
 * Section component for page sections
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Section content
 * @param {string} props.id - Section ID for navigation
 * @param {string} props.title - Section title
 * @param {string} props.subtitle - Section subtitle
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.backgroundColor - Background color variant
 */
export const Section = ({
  children,
  id,
  title,
  subtitle,
  className = '',
  backgroundColor = 'default',
  ...props
}) => {
  const classes = [
    'section',
    `section--${backgroundColor}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <section id={id} className={classes} {...props}>
      <Container>
        {(title || subtitle) && (
          <div className="section__header">
            {title && <h2 className="section__title">{title}</h2>}
            {subtitle && <p className="section__subtitle">{subtitle}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
};

Section.propTypes = {
  children: PropTypes.node.isRequired,
  id: PropTypes.string,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  className: PropTypes.string,
  backgroundColor: PropTypes.oneOf(['default', 'dark', 'light', 'accent'])
};

