# ─── Stage 1: Build ───────────────────────────────────────────────────────────
FROM maven:3.9.6-eclipse-temurin-17 AS builder

WORKDIR /app

# Cache de dependencias
COPY pom.xml .
RUN mvn -B -q -e -C dependency:go-offline

# Copiar código y compilar
COPY src ./src
RUN mvn -B -q clean package -DskipTests

# ─── Stage 2: Runtime ─────────────────────────────────────────────────────────
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

# Crear usuario no root
RUN addgroup -S spring && adduser -S spring -G spring

# Copiar JAR
COPY --from=builder /app/target/*.jar app.jar

# Instalar curl para healthcheck
RUN apk add --no-cache curl

# Permisos
RUN chown -R spring:spring /app
USER spring

EXPOSE 8080

ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]