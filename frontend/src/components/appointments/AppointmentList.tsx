import { useState, useEffect } from 'react';
import type { Appointment } from '../../types';
import { fetchAppointments, updateAppointmentStatus, deleteAppointment } from '../../api';
import { Card } from '../ui/Card';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { AppointmentItem } from './AppointmentItem';
import { Calendar, RefreshCw, Filter, LayoutGrid } from 'lucide-react';

interface Props {
    refreshTrigger: number;
}

export function AppointmentList({ refreshTrigger }: Props) {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [filter, setFilter] = useState<string>('Todos');
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<number | null>(null);

    const loadAppointments = () => {
        setLoading(true);
        fetchAppointments(filter)
            .then((res) => setAppointments(res))
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadAppointments();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filter, refreshTrigger]);

    const handleStatusUpdate = async (id: number, status: 'DONE') => {
        setActionLoading(id);
        try {
            await updateAppointmentStatus(id, { status });
            loadAppointments();
        } catch (err: any) {
            alert(err.message || 'Error al actualizar el estado.');
        } finally {
            setActionLoading(null);
        }
    };

    const handleCancel = async (id: number) => {
        if (!window.confirm('¿Seguro que deseas cancelar esta cita?')) return;
        setActionLoading(id);
        try {
            await deleteAppointment(id);
            loadAppointments();
        } catch (err: any) {
            alert(err.message || 'Error al cancelar.');
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <Card className="flex flex-col h-full max-h-[800px]">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                    <div className="p-2 bg-purple-500 rounded-xl">
                        <LayoutGrid className="w-5 h-5 text-white" />
                    </div>
                    Agenda de Citas
                </h2>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Button
                        variant="secondary"
                        onClick={loadAppointments}
                        className="p-3.5 px-3.5 rounded-2xl"
                        title="Refrescar"
                    >
                        <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin text-indigo-500' : 'text-slate-500'}`} />
                    </Button>

                    <Select
                        label=""
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="w-40 py-2.5"
                        icon={<Filter className="w-4 h-4" />}
                        options={[
                            { value: 'Todos', label: 'Todas' },
                            { value: 'PENDING', label: 'Pendientes' },
                            { value: 'DONE', label: 'Atendidas' },
                            { value: 'CANCELLED', label: 'Canceladas' },
                        ]}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto min-h-0 pr-2 -mr-2 space-y-4">
                {loading && appointments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-400 space-y-4">
                        <RefreshCw className="w-10 h-10 animate-spin text-indigo-200" />
                        <span className="font-bold tracking-widest text-xs uppercase animate-pulse">Sincronizando...</span>
                    </div>
                ) : appointments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-200">
                        <Calendar className="w-12 h-12 text-slate-200 mb-4" />
                        <p className="text-slate-400 font-bold">No hay citas registradas.</p>
                    </div>
                ) : (
                    appointments.map((appt) => (
                        <AppointmentItem
                            key={appt.id}
                            appointment={appt}
                            onStatusUpdate={handleStatusUpdate}
                            onCancel={handleCancel}
                            isLoading={actionLoading === appt.id}
                        />
                    ))
                )}
            </div>
        </Card>
    );
}
