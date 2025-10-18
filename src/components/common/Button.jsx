import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  onClick, 
  disabled = false, 
  loading = false, 
  icon: Icon,
  iconPosition = 'left',
  type = 'button',
  className = '',
  ...props 
}) => {
  const buttonClasses = `
    btn 
    btn--${variant} 
    btn--${size} 
    ${loading ? 'btn--loading' : ''} 
    ${disabled ? 'btn--disabled' : ''}
    ${className}
  `.trim();

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="btn__spinner"></span>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="btn__icon btn__icon--left" />}
          <span className="btn__text">{children}</span>
          {Icon && iconPosition === 'right' && <Icon className="btn__icon btn__icon--right" />}
        </>
      )}
    </button>
  );
};

export default Button;