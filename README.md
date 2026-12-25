# Spring Boot REST API - 3 Tier DevOps Project

A hands-on three-tier application deployment project built using Java, Spring Boot, PostgreSQL, Docker and Docker Compose.

The project demonstrates REST API development, database connectivity, containerization and communication between multiple Ubuntu virtual machines.

## Project Architecture

The project uses three Ubuntu virtual machines:

| VM | Role | Host-only IP | Services |
|---|---|---|---|
| VM1 | Database Server | 192.168.56.102 | Docker, PostgreSQL 16 |
| VM2 | Application Server | 192.168.56.101 | Docker, Spring Boot API |
| VM3 | Client | 192.168.56.103 | API testing using curl/Postman |

### Application Flow

1. Client VM sends an HTTP request to the Spring Boot API.
2. Application VM receives the request on port 8080.
3. Spring Boot communicates with PostgreSQL on VM1 using JDBC.
4. PostgreSQL processes the database operation.
5. The API returns the response to the client.

## Technology Stack

- Java 21
- Spring Boot 2.7.18
- Apache Maven
- PostgreSQL 16
- Docker
- Docker Compose
- Ubuntu Server 24.04
- Git and GitHub
- curl / Postman


## Project Structure

```text
spring-api/
├── src/
│   └── main/
│       └── java/
│           └── com/
│               └── devops/
│                   ├── App.java
│                   └── User.java
├── Dockerfile
├── compose.yaml
├── pom.xml
├── .gitignore
└── README.md
```

## Application Features

The application provides CRUD operations for user records.

| HTTP Method | Endpoint | Operation |
|---|---|---|
| GET | /users | Retrieve all users |
| POST | /users | Create a user |
| PUT | /users/{id} | Update a user |
| DELETE | /users/{id} | Delete a user |

## Database Configuration

The application connects to PostgreSQL using environment variables.

| Variable | Description |
|---|---|
| DB_URL | PostgreSQL JDBC connection URL |
| DB_USERNAME | PostgreSQL username |
| DB_PASSWORD | PostgreSQL password |

Database credentials are stored in a local `.env` file and excluded from Git using `.gitignore`.

## Docker Configuration

The application is packaged into a Docker image using the Dockerfile.

- Base image: Eclipse Temurin Java 21 JRE
- Docker image: spring-api:v2
- Container name: spring-api-container
- Port mapping: 8080:8080
- Restart policy: unless-stopped

Docker Compose manages the application container and its environment variables.

## Build and Deployment

Run these steps on the Application Server (VM2).

### 1. Configure environment variables

Create a local `.env` file containing:

```env
DB_URL=jdbc:postgresql://192.168.56.102:5433/devopsdb
DB_USERNAME=devopsuser
DB_PASSWORD=<your_database_password>
```

Replace the password placeholder with your actual database password. Never commit this file.

### 2. Build the application

```bash
mvn clean package
```

### 3. Build the Docker image

```bash
docker build -t spring-api:v2 .
```

### 4. Start the application

```bash
docker compose up -d
```

### 5. Check the running container

```bash
docker ps
docker logs spring-api-container
```

The PostgreSQL database on VM1 must be running and reachable from VM2.

## API Testing

The API is available on port 8080 of the Application Server.

### GET - Retrieve users

```bash
curl http://192.168.56.101:8080/users
```

### POST - Create a user

```bash
curl -X POST http://192.168.56.101:8080/users \
-H "Content-Type: application/json" \
-d '{"name":"Minhaj","email":"minhaj@example.com"}'
```

### PUT - Update a user

```bash
curl -X PUT http://192.168.56.101:8080/users/1 \
-H "Content-Type: application/json" \
-d '{"name":"Minhaj Updated","email":"updated@example.com"}'
```

### DELETE - Delete a user

```bash
curl -X DELETE http://192.168.56.101:8080/users/1
```

Replace the example ID with an existing database record ID when testing update or delete operations.

## Security Practices

- Database credentials are read through environment variables.
- The `.env` file is excluded using `.gitignore`.
- Database passwords are not stored in Java source code.
- PreparedStatement is used for parameterized database operations.

## Future Improvements

- Jenkins CI/CD pipeline integration.
- GitHub webhook automation.
- Automated Docker image build and deployment.
- Infrastructure automation and monitoring.

## Project Status

### Completed

- Spring Boot REST API with CRUD operations.
- PostgreSQL database integration.
- Dockerization of the application.
- Docker Compose configuration.
- Environment-based database credentials.
- GitHub source code management.

### Planned

- Jenkins CI/CD pipeline.
- Automated deployment workflow.

---

**Project:** Spring Boot REST API - 3 Tier DevOps Project
