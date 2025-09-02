import React from 'react';

/**
 * Card component with glass effect styling
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.noPadding - Whether to remove padding
 * @returns {JSX.Element} Card component
 */
const Card = ({
  children,
  className = '',
  noPadding = false,
  ...rest
}) => {
  const baseClasses = 'glass-effect rounded-xl';
  const paddingClasses = noPadding ? '' : 'p-6';
  
  const classes = `
    ${baseClasses}
    ${paddingClasses}
    ${className}
  `;

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
};

export default Card;

