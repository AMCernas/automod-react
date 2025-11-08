/**
 * Reusable Card component
 * Follows Single Responsibility Principle - handles only card rendering
 * Follows Open/Closed Principle - extensible via props and children
 */

import PropTypes from 'prop-types';
import './Card.css';

/**
 * Card component for displaying content in a container
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onClick - Click handler
 */
export const Card = ({ children, className = '', onClick, ...props }) => {
  const classes = ['card', className, onClick && 'card--clickable']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} onClick={onClick} {...props}>
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  onClick: PropTypes.func
};

