import React from 'react';
import type { Appointment } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Calendar, User, Check, X, Scissors, Mail, Clock } from 'lucide-react';

interface AppointmentItemProps {
    appointment: Appointment;
    onStatusUpdate: (id: number, status: 'DONE') => Promise<void>;
    onCancel: (id: number) => Promise<void>;
    isLoading: boolean;
}

export const AppointmentItem: React.FC<AppointmentItemProps> = ({
    appointment,
    onStatusUpdate,
    onCancel,
    isLoading
}) => {
    return (
        <div className="group bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500 opacity-20 group-hover:opacity-100 transition-opacity" />

            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
                <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                            <User className="w-5 h-5 text-indigo-500" />
                            {appointment.clientName}
                        </h3>
                        <Badge status={appointment.status} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-sm">
                        <div className="flex items-center gap-2.5 text-slate-600 font-semibold bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                            <Scissors className="w-4 h-4 text-indigo-500" />
                            {appointment.service.name}
                            <span className="text-slate-400 font-medium">({appointment.service.duration}min)</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-slate-600 font-semibold bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                            <Calendar className="w-4 h-4 text-purple-500" />
                            {appointment.date}
                            <span className="text-slate-400 mx-1">•</span>
                            <Clock className="w-4 h-4 text-purple-500" />
                            {appointment.time}
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 font-medium sm:col-span-2 ml-1">
                            <Mail className="w-4 h-4" />
                            {appointment.clientEmail}
                        </div>
                    </div>
                </div>

                {appointment.status === 'PENDING' && (
                    <div className="flex gap-2 w-full xl:w-auto">
                        <Button
                            variant="success"
                            onClick={() => onStatusUpdate(appointment.id, 'DONE')}
                            isLoading={isLoading}
                            className="flex-1 xl:flex-none py-2 px-4 rounded-xl"
                            leftIcon={<Check className="w-4 h-4" />}
                        >
                            Atender
                        </Button>
                        <Button
                            variant="danger"
                            onClick={() => onCancel(appointment.id)}
                            isLoading={isLoading}
                            className="flex-1 xl:flex-none py-2 px-4 rounded-xl"
                            leftIcon={<X className="w-4 h-4" />}
                        >
                            Cancelar
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};
