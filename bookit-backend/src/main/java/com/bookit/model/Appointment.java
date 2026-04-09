package com.bookit.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "appointments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "clientName is required")
    @Column(nullable = false)
    private String clientName;

    @NotBlank(message = "clientEmail is required")
    @Email(message = "clientEmail must be a valid email address")
    @Column(nullable = false)
    private String clientEmail;

    @NotNull(message = "date is required")
    @Column(nullable = false)
    private LocalDate date;

    @NotNull(message = "time is required")
    @Column(nullable = false)
    private LocalTime time;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AppointmentStatus status = AppointmentStatus.PENDING;

    @NotNull(message = "service is required")
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "service_id", nullable = false)
    private Service service;
}
