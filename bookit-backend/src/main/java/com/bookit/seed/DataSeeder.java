package com.bookit.seed;

import com.bookit.model.Service;
import com.bookit.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final ServiceRepository serviceRepository;

    @Override
    public void run(String... args) {
        if (serviceRepository.count() == 0) {
            log.info("Seeding initial services...");

            List<Service> services = List.of(
                new Service(null, "Corte de cabello",
                        "Corte personalizado para hombre o mujer", 30),
                new Service(null, "Asesoría académica",
                        "Orientación y apoyo en temas académicos", 60),
                new Service(null, "Consulta técnica",
                        "Resolución de dudas y problemas técnicos", 45),
                new Service(null, "Tutoría",
                        "Sesión de tutoría personalizada", 90)
            );

            serviceRepository.saveAll(services);
            log.info("Seeded {} services.", services.size());
        } else {
            log.info("Services table already has data — skipping seed.");
        }
    }
}
