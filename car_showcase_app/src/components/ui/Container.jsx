/**
 * Reusable Container component
 * Follows Single Responsibility Principle - handles only layout
 * Follows DRY principle - consistent container styling
 */

import PropTypes from 'prop-types';
import './Container.css';

/**
 * Container component for consistent page width and padding
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Container content
 * @param {string} props.size - Container max-width size
 * @param {string} props.className - Additional CSS classes
 */
export const Container = ({ children, size = 'large', className = '', ...props }) => {
  const sizeClasses = {
    small: 'container--small',
    medium: 'container--medium',
    large: 'container--large',
    full: 'container--full'
  };

  const classes = ['container', sizeClasses[size] || sizeClasses.large, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

Container.propTypes = {
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large', 'full']),
  className: PropTypes.string
};

