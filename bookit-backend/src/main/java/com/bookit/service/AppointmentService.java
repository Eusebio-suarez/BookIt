package com.bookit.service;

import com.bookit.dto.CreateAppointmentRequest;
import com.bookit.exception.InvalidStatusTransitionException;
import com.bookit.exception.ResourceNotFoundException;
import com.bookit.model.Appointment;
import com.bookit.model.AppointmentStatus;
import com.bookit.model.Service;
import com.bookit.repository.AppointmentRepository;
import com.bookit.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final ServiceRepository serviceRepository;

    public List<Appointment> getAll(AppointmentStatus status) {
        if (status != null) {
            return appointmentRepository.findByStatus(status);
        }
        return appointmentRepository.findAll();
    }

    public Appointment create(CreateAppointmentRequest request) {
        Service service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "serviceId " + request.getServiceId() + " not found"));

        Appointment appointment = new Appointment();
        appointment.setClientName(request.getClientName());
        appointment.setClientEmail(request.getClientEmail());
        appointment.setDate(request.getDate());
        appointment.setTime(request.getTime());
        appointment.setStatus(AppointmentStatus.PENDING); // always PENDING on creation
        appointment.setService(service);

        return appointmentRepository.save(appointment);
    }

    public Appointment updateStatus(Long id, AppointmentStatus newStatus) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Appointment with id " + id + " not found"));

        AppointmentStatus current = appointment.getStatus();

        if (current == AppointmentStatus.CANCELLED && newStatus == AppointmentStatus.DONE) {
            throw new InvalidStatusTransitionException(
                    "A cancelled appointment cannot be marked as done");
        }

        if (current == AppointmentStatus.DONE && newStatus == AppointmentStatus.CANCELLED) {
            throw new InvalidStatusTransitionException(
                    "A completed appointment cannot be cancelled");
        }

        appointment.setStatus(newStatus);
        return appointmentRepository.save(appointment);
    }

    public Appointment cancel(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Appointment with id " + id + " not found"));

        if (appointment.getStatus() == AppointmentStatus.DONE) {
            throw new InvalidStatusTransitionException(
                    "A completed appointment cannot be cancelled");
        }

        appointment.setStatus(AppointmentStatus.CANCELLED);
        return appointmentRepository.save(appointment);
    }
}
