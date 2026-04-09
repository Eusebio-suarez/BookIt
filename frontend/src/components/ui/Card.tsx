import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '', id }) => {
    return (
        <div
            id={id}
            className={`bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-6 sm:p-8 relative overflow-hidden transition-all duration-300 ${className}`}
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl -ml-16 -mb-16"></div>
            <div className="relative z-10 h-full flex flex-col">
                {children}
            </div>
        </div>
    );
};
