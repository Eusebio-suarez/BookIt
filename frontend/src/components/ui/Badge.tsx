import React from 'react';

interface BadgeProps {
    status: 'PENDING' | 'DONE' | 'CANCELLED';
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, className = '' }) => {
    const configs = {
        PENDING: {
            label: 'Pendiente',
            styles: 'bg-amber-100/80 text-amber-700 border-amber-200',
        },
        DONE: {
            label: 'Atendida',
            styles: 'bg-emerald-100/80 text-emerald-700 border-emerald-200',
        },
        CANCELLED: {
            label: 'Cancelada',
            styles: 'bg-rose-100/80 text-rose-700 border-rose-200',
        },
    };

    const { label, styles } = configs[status];

    return (
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all duration-300 ${styles} ${className}`}>
            {label}
        </span>
    );
};
