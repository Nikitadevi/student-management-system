# 🎓 Student Management System with CI/CD Pipeline

A complete DevOps project featuring a CRUD-based Student Management System with Docker containerization and CI/CD pipelines.

![Tech Stack](https://img.shields.io/badge/Spring_Boot-3.2.5-green?style=flat-square&logo=spring-boot)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue?style=flat-square&logo=mysql)
![Docker](https://img.shields.io/badge/Docker-Compose-blue?style=flat-square&logo=docker)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub_Actions_|_Jenkins-orange?style=flat-square)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick Start with Docker](#quick-start-with-docker)
- [Run Locally without Docker](#run-locally-without-docker)
- [API Endpoints](#api-endpoints)
- [CI/CD Pipelines](#cicd-pipelines)
- [Screenshots](#screenshots)

---

## ✨ Features

- **Add Student** - Create new student records
- **View Students** - Display all students in a beautiful table
- **Update Student** - Edit existing student information
- **Delete Student** - Remove student records with confirmation
- **Search** - Filter students by name, email, or department
- **Dashboard Stats** - View total students and departments at a glance
- **Responsive Design** - Works on desktop and mobile devices

---

## 🛠️ Tech Stack

| Layer          | Technology        |
|----------------|-------------------|
| Frontend       | HTML, CSS, JavaScript |
| Backend        | Spring Boot 3.2.5 (Java 17) |
| Database       | MySQL 8.0         |
| Build Tool     | Maven             |
| Containerization | Docker & Docker Compose |
| Web Server     | Nginx (Frontend)  |
| CI/CD          | GitHub Actions & Jenkins |

---

## 📁 Project Structure

```
student-management-system/
├── .github/
│   └── workflows/
│       └── ci.yml                # GitHub Actions workflow
├── backend/
│   ├── Dockerfile                # Backend Docker image
│   ├── pom.xml                   # Maven configuration
│   └── src/
│       ├── main/
│       │   ├── java/com/studentmgmt/
│       │   │   ├── StudentManagementApplication.java
│       │   │   ├── controller/
│       │   │   │   └── StudentController.java
│       │   │   ├── model/
│       │   │   │   └── Student.java
│       │   │   ├── repository/
│       │   │   │   └── StudentRepository.java
│       │   │   ├── service/
│       │   │   │   └── StudentService.java
│       │   │   └── exception/
│       │   │       └── GlobalExceptionHandler.java
│       │   └── resources/
│       │       └── application.properties
│       └── test/
│           ├── java/com/studentmgmt/
│           │   ├── StudentManagementApplicationTests.java
│           │   └── service/
│           │       └── StudentServiceTest.java
│           └── resources/
│               └── application-test.properties
├── frontend/
│   ├── Dockerfile                # Frontend Docker image
│   ├── nginx.conf                # Nginx configuration
│   ├── index.html                # Main HTML page
│   ├── style.css                 # Styles (dark theme)
│   └── app.js                    # Frontend JavaScript
├── database/
│   ├── Dockerfile                # Database Docker image
│   └── init.sql                  # Database initialization
├── docker-compose.yml            # Multi-container setup
├── Jenkinsfile                   # Jenkins pipeline
├── .gitignore
└── README.md
```

---

## 📋 Prerequisites

Make sure you have the following installed:

- **Docker** (v20.10+) - [Download](https://docs.docker.com/get-docker/)
- **Docker Compose** (v2.0+) - Usually included with Docker Desktop
- **Git** - [Download](https://git-scm.com/downloads)

For local development without Docker:
- **Java 17** - [Download](https://adoptium.net/)
- **Maven 3.8+** - [Download](https://maven.apache.org/download.cgi)
- **MySQL 8.0** - [Download](https://dev.mysql.com/downloads/mysql/)

---

## 🚀 Quick Start with Docker

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/student-management-system.git
cd student-management-system
```

### Step 2: Build and Start All Services

```bash
# Build and start all 3 containers
docker-compose up -d --build
```

### Step 3: Access the Application

| Service    | URL                          |
|------------|------------------------------|
| Frontend   | http://localhost             |
| Backend API| http://localhost:8080/api/students |
| MySQL      | localhost:3307 (user: root, password: rootpassword) |

### Step 4: Stop the Application

```bash
docker-compose down
```

### Useful Docker Commands

```bash
# View running containers
docker-compose ps

# View logs
docker-compose logs -f

# View logs for a specific service
docker-compose logs -f backend

# Rebuild a specific service
docker-compose up -d --build backend

# Remove all data (including database)
docker-compose down -v
```

---

## 💻 Run Locally without Docker

### Step 1: Set up MySQL

```bash
# Login to MySQL
mysql -u root -p

# Run the initialization script
source database/init.sql
```

### Step 2: Configure Backend

Update `backend/src/main/resources/application.properties` if your MySQL credentials are different:

```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

### Step 3: Build and Run Backend

```bash
cd backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start at `http://localhost:8080`

### Step 4: Open Frontend

Open `frontend/index.html` in your browser.

> **Note:** When running locally without Docker, update the `API_BASE_URL` in `frontend/app.js` to `http://localhost:8080/api/students`

---

## 🔗 API Endpoints

| Method | Endpoint              | Description          |
|--------|----------------------|----------------------|
| GET    | `/api/students`       | Get all students     |
| GET    | `/api/students/{id}`  | Get student by ID    |
| POST   | `/api/students`       | Create a new student |
| PUT    | `/api/students/{id}`  | Update a student     |
| DELETE | `/api/students/{id}`  | Delete a student     |

### Example: Create a Student

```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "department": "Computer Science"
  }'
```

---

## 🔄 CI/CD Pipelines

### GitHub Actions

The workflow (`.github/workflows/ci.yml`) runs automatically on:
- Push to `main` or `master` branch
- Pull requests to `main` or `master` branch

**Pipeline Steps:**
1. ✅ Checkout code
2. ✅ Set up Java 17
3. ✅ Build with Maven
4. ✅ Run unit tests
5. ✅ Package application
6. ✅ Build Docker images

### Jenkins

The `Jenkinsfile` defines a pipeline with these stages:
1. 📥 Checkout - Pull latest code
2. 🔨 Build - Compile with Maven
3. 🧪 Test - Run unit tests
4. 📦 Package - Create JAR file
5. 🐳 Docker Build - Build Docker images
6. 🚀 Deploy - Deploy with Docker Compose

**To set up Jenkins:**
1. Install Jenkins
2. Install required plugins: Docker Pipeline, Maven
3. Create a new Pipeline job
4. Point it to your repository
5. Jenkins will use the `Jenkinsfile` automatically

---

## 📸 Screenshots

### Dashboard
The main dashboard shows all students with search functionality, stats cards, and action buttons.

### Add/Edit Student
A clean modal form for adding or editing student information.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- [Spring Boot](https://spring.io/projects/spring-boot)
- [Docker](https://www.docker.com/)
- [Nginx](https://www.nginx.com/)
- [MySQL](https://www.mysql.com/)
