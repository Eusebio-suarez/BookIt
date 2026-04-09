export type AppointmentStatus = 'PENDING' | 'DONE' | 'CANCELLED';

export interface Service {
    id: number;
    name: string;
    description: string;
    duration: number; // en minutos
}

export interface Appointment {
    id: number;
    clientName: string;
    clientEmail: string;
    date: string;       // formato ISO: "YYYY-MM-DD"
    time: string;       // formato "HH:mm"
    status: AppointmentStatus;
    service: Service;   // objeto completo, no solo el ID
}

export interface CreateAppointmentPayload {
    clientName: string;
    clientEmail: string;
    date: string;
    time: string;
    serviceId: number;
}

export interface UpdateStatusPayload {
    status: AppointmentStatus;
}
