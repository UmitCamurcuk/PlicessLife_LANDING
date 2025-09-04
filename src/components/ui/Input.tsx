import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  icon,
  iconPosition = 'left',
  fullWidth = true,
  className = '',
  ...props
}) => {
  const baseClasses = `
    px-6 py-4 border-2 rounded-xl transition-all duration-300 text-base font-medium
    focus:ring-4 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const stateClasses = error
    ? 'border-error-500 focus:border-error-500 focus:ring-error-500/20'
    : 'border-gray-200 focus:border-accent-500 focus:ring-accent-500/20 hover:border-accent-300';

  const widthClass = fullWidth ? 'w-full' : '';
  const iconPaddingClass = icon 
    ? iconPosition === 'left' ? 'pl-12' : 'pr-12'
    : '';

  const inputClasses = `
    ${baseClasses}
    ${stateClasses}
    ${widthClass}
    ${iconPaddingClass}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label className="block text-base font-semibold text-primary-700 mb-3">
          {label}
          {props.required && <span className="text-error-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {icon && iconPosition === 'left' && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        
        <input
          className={inputClasses}
          {...props}
        />
        
        {icon && iconPosition === 'right' && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
      </div>
      
      {error && (
        <p className="mt-2 text-sm text-error-600 font-medium">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="mt-2 text-sm text-primary-500">{helperText}</p>
      )}
    </div>
  );
};

export default Input;