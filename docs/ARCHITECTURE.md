# System Architecture

## 1. Overview

This project implements a three-tier architecture using three Ubuntu virtual machines. It separates the client, application and database layers to demonstrate a practical DevOps deployment environment.

## 2. Infrastructure Overview

| Virtual Machine | Role | Host-only IP | Main Components |
|---|---|---|---|
| VM1 | Database Server | 192.168.56.102 | Docker, PostgreSQL 16 |
| VM2 | Application Server | 192.168.56.101 | Docker, Spring Boot REST API |
| VM3 | Client Server | 192.168.56.103 | curl, Postman |

All three virtual machines communicate through the VirtualBox Host-only network.

## 3. Architecture Diagram

```text
+---------------------------+
|       VM3 - Client        |
|                           |
|       curl / Postman      |
|                           |
|     192.168.56.103        |
+-------------+-------------+
              |
              | HTTP Request
              | Port 8080
              v
+---------------------------+
|   VM2 - Application       |
|                           |
|   Docker Container        |
|   spring-api-container    |
|                           |
|   Spring Boot REST API    |
|   Port 8080               |
|                           |
|   192.168.56.101          |
+-------------+-------------+
              |
              | JDBC Connection
              | PostgreSQL Port 5433
              v
+---------------------------+
|     VM1 - Database        |
|                           |
|   Docker Container        |
|   postgres-container      |
|                           |
|   PostgreSQL 16           |
|   Database: devopsdb      |
|                           |
|   192.168.56.102          |
+---------------------------+
```

## 4. Application Layer

The application runs inside a Docker container on VM2.

- Framework: Spring Boot 2.7.18
- Java Runtime: Java 21
- Application Port: 8080
- Docker Image: spring-api:v2
- Container Name: spring-api-container

The REST API supports the following operations:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /users | Retrieve users |
| POST | /users | Create a user |
| PUT | /users/{id} | Update a user |
| DELETE | /users/{id} | Delete a user |

## 5. Database Layer

PostgreSQL 16 runs inside a Docker container on VM1.

- Container Name: postgres-container
- Database Name: devopsdb
- PostgreSQL Container Port: 5432
- VM1 Published Port: 5433

VM2 connects to PostgreSQL using the VM1 host-only IP address and published port.

Database connection URL:

```text
jdbc:postgresql://192.168.56.102:5433/devopsdb
```

## 6. Container Configuration

Docker Compose manages the Spring Boot application container on VM2.

The application uses the following environment variables:

- DB_URL
- DB_USERNAME
- DB_PASSWORD

Database credentials are maintained in a local `.env` file and are excluded from Git tracking.

The PostgreSQL container uses a persistent Docker volume named `postgres_data` to retain database records.

## 7. Request and Data Flow

1. The client sends an HTTP request from VM3.
2. VM2 receives the request on port 8080.
3. Spring Boot processes the requested API operation.
4. The application obtains database connection details from environment variables.
5. JDBC connects to PostgreSQL on VM1 through port 5433.
6. PostgreSQL executes the SQL operation.
7. The API returns the result to the client.

## 8. Security Considerations

- Database credentials are not hardcoded in Java source code.
- Environment variables are used for database configuration.
- The `.env` file is excluded from Git.
- PreparedStatement is used for parameterized SQL operations.
- Database access is performed through the private Host-only network.

## 9. Future Enhancements

- Jenkins CI/CD pipeline.
- GitHub webhook integration.
- Automated Docker image build and deployment.
- Infrastructure automation.
- Application and infrastructure monitoring.

