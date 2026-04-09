import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    icon?: React.ReactNode;
    error?: string;
    isLoading?: boolean;
    options: { value: string | number; label: string }[];
    placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({ label, icon, error, isLoading, options, placeholder, className = '', ...props }) => {
    return (
        <div className="space-y-1.5 w-full">
            <label className="block text-sm font-bold text-slate-700 ml-1">
                {label} {props.required && <span className="text-rose-500">*</span>}
            </label>
            <div className="relative group">
                {icon && (
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors pointer-events-none">
                        {icon}
                    </span>
                )}
                <select
                    className={`
            w-full bg-white border border-slate-200 rounded-2xl py-3.5 
            ${icon ? 'pl-11' : 'pl-5'} pr-12
            appearance-none focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 
            transition-all duration-300 font-medium text-slate-700 cursor-pointer
            ${error ? 'border-rose-500 focus:ring-rose-500/10 focus:border-rose-500' : ''}
            ${isLoading ? 'bg-slate-50 cursor-not-allowed text-slate-400' : ''}
            ${className}
          `}
                    disabled={isLoading || props.disabled}
                    {...props}
                >
                    {placeholder && <option value="" disabled>{placeholder}</option>}
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <ChevronDown className="h-5 w-5" />
                    )}
                </div>
            </div>
            {error && <p className="text-xs font-semibold text-rose-500 ml-1">{error}</p>}
        </div>
    );
};
