import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    icon?: React.ReactNode;
    error?: string;
}

export const Input: React.FC<InputProps> = ({ label, icon, error, className = '', ...props }) => {
    return (
        <div className="space-y-1.5 w-full">
            <label className="block text-sm font-bold text-slate-700 ml-1">
                {label} {props.required && <span className="text-rose-500">*</span>}
            </label>
            <div className="relative group">
                {icon && (
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                        {icon}
                    </span>
                )}
                <input
                    className={`
            w-full bg-white border border-slate-200 rounded-2xl py-3.5 
            ${icon ? 'pl-11' : 'pl-5'} pr-5
            focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 
            transition-all duration-300 placeholder-slate-400 font-medium text-slate-700
            ${error ? 'border-rose-500 focus:ring-rose-500/10 focus:border-rose-500' : ''}
            ${className}
          `}
                    {...props}
                />
            </div>
            {error && <p className="text-xs font-semibold text-rose-500 ml-1">{error}</p>}
        </div>
    );
};
