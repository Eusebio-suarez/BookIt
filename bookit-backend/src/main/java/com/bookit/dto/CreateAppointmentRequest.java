package com.bookit.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class CreateAppointmentRequest {

    @NotBlank(message = "clientName is required")
    private String clientName;

    @NotBlank(message = "clientEmail is required")
    @Email(message = "clientEmail must be a valid email address")
    private String clientEmail;

    @NotNull(message = "date is required")
    private LocalDate date;

    @NotNull(message = "time is required")
    @JsonFormat(pattern = "HH:mm")
    private LocalTime time;

    @NotNull(message = "serviceId is required")
    private Long serviceId;
}
