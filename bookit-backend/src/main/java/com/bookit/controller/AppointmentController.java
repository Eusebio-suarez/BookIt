package com.bookit.controller;

import com.bookit.dto.CreateAppointmentRequest;
import com.bookit.dto.UpdateStatusRequest;
import com.bookit.model.Appointment;
import com.bookit.model.AppointmentStatus;
import com.bookit.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    // GET /appointments  or  GET /appointments?status=PENDING
    @GetMapping
    public ResponseEntity<List<Appointment>> getAll(
            @RequestParam(required = false) AppointmentStatus status) {
        return ResponseEntity.ok(appointmentService.getAll(status));
    }

    // POST /appointments
    @PostMapping
    public ResponseEntity<Appointment> create(
            @Valid @RequestBody CreateAppointmentRequest request) {
        Appointment created = appointmentService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // PATCH /appointments/:id/status
    @PatchMapping("/{id}/status")
    public ResponseEntity<Appointment> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusRequest request) {
        Appointment updated = appointmentService.updateStatus(id, request.getStatus());
        return ResponseEntity.ok(updated);
    }

    // DELETE /appointments/:id  (soft-cancel, no physical delete)
    @DeleteMapping("/{id}")
    public ResponseEntity<Appointment> cancel(@PathVariable Long id) {
        Appointment cancelled = appointmentService.cancel(id);
        return ResponseEntity.ok(cancelled);
    }
}
