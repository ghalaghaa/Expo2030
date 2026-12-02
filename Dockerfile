# One image: the Angular site is built and served by the Spring Boot app.

# 1) Build the Angular frontend
FROM node:22-alpine AS frontend
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
RUN npx ng build --configuration production

# 2) Build the Spring Boot backend with the frontend inside it
FROM maven:3.9-eclipse-temurin-21 AS backend
WORKDIR /app/backend
COPY backend/pom.xml ./
RUN mvn -q -B dependency:go-offline
COPY backend/src ./src
COPY --from=frontend /app/frontend/dist/frontend/browser ./src/main/resources/static
RUN mvn -q -B -DskipTests package

# 3) Run
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=backend /app/backend/target/expo-riyadh-backend-1.0.0.jar app.jar
ENV PORT=8080
EXPOSE 8080
CMD ["sh", "-c", "java -XX:MaxRAMPercentage=75 -jar app.jar"]
