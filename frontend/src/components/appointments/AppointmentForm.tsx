import { useState, useEffect } from 'react';
import type { Service, CreateAppointmentPayload } from '../../types';
import { fetchServices, createAppointment } from '../../api';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Calendar, Clock, User, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';

interface Props {
    onSuccess: () => void;
}

export function AppointmentForm({ onSuccess }: Props) {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    const [form, setForm] = useState<CreateAppointmentPayload>({
        clientName: '',
        clientEmail: '',
        date: '',
        time: '',
        serviceId: 0,
    });

    useEffect(() => {
        fetchServices()
            .then((res) => {
                setServices(res);
                if (res.length > 0) setForm((prev) => ({ ...prev, serviceId: res[0].id }));
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        setSuccessMsg(null);

        try {
            await createAppointment({ ...form, serviceId: Number(form.serviceId) });
            setSuccessMsg('¡Cita registrada con éxito!');
            setForm((prev) => ({ ...prev, clientName: '', clientEmail: '', date: '', time: '' }));
            onSuccess();
            setTimeout(() => setSuccessMsg(null), 5000);
        } catch (err: any) {
            setError(err.message || 'Error al registrar la cita.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Card className="h-full">
            <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                <div className="p-2 bg-indigo-500 rounded-xl">
                    <Calendar className="w-5 h-5 text-white" />
                </div>
                Nueva Cita
            </h2>

            {error && (
                <div className="p-4 mb-6 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100 flex items-start animate-in fade-in slide-in-from-top-2">
                    <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-bold">{error}</p>
                </div>
            )}

            {successMsg && (
                <div className="p-4 mb-6 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-100 flex items-start animate-in fade-in slide-in-from-top-2">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-bold">{successMsg}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-5">
                    <Select
                        label="Servicio"
                        required
                        value={form.serviceId}
                        isLoading={loading}
                        onChange={(e) => setForm({ ...form, serviceId: Number(e.target.value) })}
                        options={services.map((s) => ({ value: s.id, label: `${s.name} (${s.duration} min)` }))}
                        placeholder="Seleccione un servicio"
                        icon={<Clock className="w-4 h-4" />}
                    />

                    <div className="grid grid-cols-1 gap-5">
                        <Input
                            label="Nombre Completo"
                            required
                            value={form.clientName}
                            onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                            placeholder="Ej. Juan Pérez"
                            icon={<User className="w-4 h-4" />}
                        />
                        <Input
                            label="Correo Electrónico"
                            type="email"
                            required
                            value={form.clientEmail}
                            onChange={(e) => setForm({ ...form, clientEmail: e.target.value })}
                            placeholder="juan@email.com"
                            icon={<Mail className="w-4 h-4" />}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                        <Input
                            label="Fecha"
                            type="date"
                            required
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                            icon={<Calendar className="w-4 h-4" />}
                        />
                        <Input
                            label="Hora"
                            type="time"
                            required
                            value={form.time}
                            onChange={(e) => setForm({ ...form, time: e.target.value })}
                            icon={<Clock className="w-4 h-4" />}
                        />
                    </div>
                </div>

                <Button
                    type="submit"
                    isLoading={submitting}
                    className="w-full mt-8 py-4 "
                    rightIcon={<Send className="w-4 h-4" />}
                >
                    Confirmar Reserva
                </Button>
            </form>
        </Card>
    );
}
