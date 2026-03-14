# =========================
# Build stage
# =========================
FROM gradle:7.6.4-jdk17 AS builder
WORKDIR /app

# Copy only gradle files first for caching dependencies
COPY build.gradle settings.gradle gradlew /app/
COPY gradle /app/gradle

# Download dependencies (cached unless build.gradle changes)
RUN ./gradlew dependencies --no-daemon || return 0

# Copy the rest of the source code
COPY . .

# Build the application (skip tests for faster builds; remove --exclude-task if you want tests)
RUN ./gradlew clean bootJar --no-daemon --exclude-task test

# =========================
# Run stage
# =========================
FROM eclipse-temurin:21-jammy
WORKDIR /app

# expose port 1000 for render
EXPOSE 10000

# Copy only the jar from builder
COPY --from=builder /app/build/libs/*.jar app.jar

# Run the app
ENTRYPOINT ["java", "-jar", "app.jar"]