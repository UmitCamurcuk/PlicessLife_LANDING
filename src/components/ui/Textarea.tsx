import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  helperText,
  fullWidth = true,
  className = '',
  ...props
}) => {
  const baseClasses = `
    px-6 py-4 border-2 rounded-xl transition-all duration-300 text-base font-medium
    focus:ring-4 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed
    resize-none
  `;

  const stateClasses = error
    ? 'border-error-500 focus:border-error-500 focus:ring-error-500/20'
    : 'border-gray-200 focus:border-accent-500 focus:ring-accent-500/20 hover:border-accent-300';

  const widthClass = fullWidth ? 'w-full' : '';

  const textareaClasses = `
    ${baseClasses}
    ${stateClasses}
    ${widthClass}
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
      
      <textarea
        className={textareaClasses}
        {...props}
      />
      
      {error && (
        <p className="mt-2 text-sm text-error-600 font-medium">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="mt-2 text-sm text-primary-500">{helperText}</p>
      )}
    </div>
  );
};

export default Textarea;