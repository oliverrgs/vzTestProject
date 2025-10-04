# Multi-Stack Project

This project demonstrates a full-stack application using multiple backend and frontend technologies.

## Backend Services

### Java + Spring Boot
- **Location**: `backend/java-spring/`
- **Port**: 8081
- **Features**: REST API with JPA, H2 database

### Kotlin + Spring Boot
- **Location**: `backend/kotlin-spring/`
- **Port**: 8081
- **Features**: REST API with JPA, H2 database

### TypeScript + Express
- **Location**: `backend/typescript-express/`
- **Port**: 8083
- **Features**: REST API with TypeScript, SQLite database

### Go
- **Location**: `backend/golang/`
- **Port**: 8084
- **Features**: REST API with Gin framework, SQLite database

## Frontend Applications

### Angular
- **Location**: `frontend/angular/`
- **Port**: 4200
- **Features**: Modern Angular application with TypeScript

### React Native
- **Location**: `frontend/react-native/`
- **Features**: Cross-platform mobile application

## Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- Go 1.21+
- Angular CLI
- React Native CLI

### Running the Project

1. **Backend Services**:
   ```bash
   # Java Spring Boot
   cd backend/java-spring && ./mvnw spring-boot:run
   
   # Kotlin Spring Boot
   cd backend/kotlin-spring && ./mvnw spring-boot:run
   
   # TypeScript Express
   cd backend/typescript-express && npm install && npm start
   
   # Go
   cd backend/golang && go run main.go
   ```

2. **Frontend Applications**:
   ```bash
   # Angular
   cd frontend/angular && npm install && npm run ng serve
   
   # React Native
   cd frontend/react-native && npm install && npx react-native run-android
   ```

## API Endpoints

All backends expose the following endpoints:
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Architecture

Each backend service is independent and can be run separately. The frontend applications can connect to any of the backend services.
