import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    isLoading = false,
    leftIcon,
    rightIcon,
    className = '',
    disabled,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-2xl font-bold tracking-wide transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed shadow-lg';

    const variants = {
        primary: 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-indigo-500/30 hover:-translate-y-0.5',
        secondary: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-indigo-200 shadow-slate-200/50 hover:shadow-indigo-500/10 hover:-translate-y-0.5',
        danger: 'bg-red-50 text-red-600 hover:bg-red-100 shadow-red-500/10 hover:-translate-y-0.5',
        success: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 shadow-emerald-500/10 hover:-translate-y-0.5',
        ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 shadow-none hover:shadow-none'
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
                <>
                    {leftIcon && <span className="mr-2">{leftIcon}</span>}
                    {children}
                    {rightIcon && <span className="ml-2">{rightIcon}</span>}
                </>
            )}
        </button>
    );
};
