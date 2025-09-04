import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  subtitle?: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  fullWidth?: boolean;
}

const Select: React.FC<SelectProps> = ({
  label,
  error,
  helperText,
  options,
  fullWidth = true,
  className = '',
  ...props
}) => {
  const baseClasses = `
    px-6 py-4 border-2 rounded-xl transition-all duration-300 text-base font-medium
    focus:ring-4 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed
    appearance-none bg-white pr-12
  `;

  const stateClasses = error
    ? 'border-error-500 focus:border-error-500 focus:ring-error-500/20'
    : 'border-gray-200 focus:border-accent-500 focus:ring-accent-500/20 hover:border-accent-300';

  const widthClass = fullWidth ? 'w-full' : '';

  const selectClasses = `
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
      
      <div className="relative">
        <select className={selectClasses} {...props}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.subtitle ? `${option.label} - ${option.subtitle}` : option.label}
            </option>
          ))}
        </select>
        
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <ChevronDown className="text-gray-400" size={20} />
        </div>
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

export default Select;