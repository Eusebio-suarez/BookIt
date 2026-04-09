# BookIt

BookIt es un sistema integral de gestión de citas diseñado para ofrecer una experiencia fluida tanto en el backend como en el frontend, utilizando tecnologías modernas y una arquitectura robusta basada en microservicios dockerizados.

## Descripción del Proyecto

El sistema permite la programación y administración de citas de manera eficiente, integrando:
- **Backend**: API REST desarrollada con Java 17, Spring Boot 3 y persistencia en PostgreSQL.
- **Frontend**: Interfaz de usuario intuitiva construida con React, Vite y Tailwind CSS.
- **Infraestructura**: Despliegue simplificado mediante Docker y Docker Compose.

## Imágenes en Docker Hub

Las imágenes oficiales del proyecto están disponibles en Docker Hub:

- **Backend**: [eusebio997/bookit-backend](https://hub.docker.com/r/eusebio997/bookit-backend)
- **Frontend**: [eusebio997/bookit-frontend](https://hub.docker.com/r/eusebio997/bookit-frontend)

## Instrucciones para ejecutar la aplicación

Para poner en marcha todo el ecosistema (Frontend, Backend y Base de Datos), asegúrate de tener instalado [Docker](https://www.docker.com/) y [Docker Compose](https://docs.docker.com/compose/).

Ejecuta el siguiente comando en la raíz del proyecto:

```bash
docker compose up -d
```

Este comando descargará las imágenes necesarias y levantará los servicios en segundo plano.

## Accesos Rápidos

Una vez que los contenedores estén en ejecución, puedes acceder a las diferentes partes del sistema:

- 🌐 **Frontend (Aplicación Web)**: [http://localhost](http://localhost)
- ⚙️ **Backend (Prueba de Salud)**: [http://localhost:8080/health](http://localhost:8080/health)

---
