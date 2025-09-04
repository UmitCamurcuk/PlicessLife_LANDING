import React from 'react';
import { theme } from '../../theme';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'success' | 'error' | 'warning';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  icon,
  iconPosition = 'left',
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses = `
    inline-flex items-center justify-center font-semibold rounded-xl
    transition-all duration-300 transform hover:scale-105 focus:outline-none
    focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
  `;

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700
      text-white shadow-lg hover:shadow-xl focus:ring-accent-500/25
    `,
    secondary: `
      bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white
      hover:bg-white hover:text-primary-900 shadow-xl focus:ring-white/25
    `,
    outline: `
      border-2 border-accent-500 text-accent-600 hover:bg-accent-500 hover:text-white
      focus:ring-accent-500/25
    `,
    ghost: `
      text-primary-700 hover:bg-primary-100 focus:ring-primary-500/25
    `,
    success: `
      bg-gradient-to-r from-success-500 to-success-600 hover:from-success-600 hover:to-success-700
      text-white shadow-lg hover:shadow-xl focus:ring-success-500/25
    `,
    error: `
      bg-gradient-to-r from-error-500 to-error-600 hover:from-error-600 hover:to-error-700
      text-white shadow-lg hover:shadow-xl focus:ring-error-500/25
    `,
    warning: `
      bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700
      text-white shadow-lg hover:shadow-xl focus:ring-warning-500/25
    `,
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${widthClass}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current mr-2"></div>
      )}
      {icon && iconPosition === 'left' && !loading && (
        <span className="mr-2">{icon}</span>
      )}
      {children}
      {icon && iconPosition === 'right' && !loading && (
        <span className="ml-2">{icon}</span>
      )}
    </button>
  );
};

export default Button;