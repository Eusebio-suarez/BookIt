import type { Appointment, CreateAppointmentPayload, Service, UpdateStatusPayload } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `API Error: ${response.status} ${response.statusText}`);
    }

    // Handle 204 No Content or empty responses
    const text = await response.text();
    return text ? JSON.parse(text) : {} as T;
}

export const fetchServices = (): Promise<Service[]> => {
    return request<Service[]>('/services');
};

export const fetchAppointments = (status?: string): Promise<Appointment[]> => {
    const url = status && status !== 'Todos' ? `/appointments?status=${status}` : '/appointments';
    return request<Appointment[]>(url);
};

export const createAppointment = (payload: CreateAppointmentPayload): Promise<Appointment> => {
    return request<Appointment>('/appointments', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
};

export const updateAppointmentStatus = (id: number, payload: UpdateStatusPayload): Promise<Appointment> => {
    return request<Appointment>(`/appointments/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
    });
};

export const deleteAppointment = (id: number): Promise<Appointment> => {
    return request<Appointment>(`/appointments/${id}`, {
        method: 'DELETE',
    });
};
