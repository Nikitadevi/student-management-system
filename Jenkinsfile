// =============================================
// Jenkins Pipeline - Student Management System
// =============================================
// This pipeline automates:
//   1. Pulling latest code from Git
//   2. Building the application with Maven
//   3. Running unit tests
//   4. Building Docker images
//   5. Deploying with Docker Compose

pipeline {
    // Run on any available Jenkins agent
    agent any

    // Environment variables
    environment {
        DOCKER_COMPOSE_VERSION = '3.8'
        APP_NAME = 'student-management-system'
    }

    // Pipeline stages
    stages {
        // Stage 1: Checkout code from Git
        stage('Checkout') {
            steps {
                echo '📥 Pulling latest code from repository...'
                checkout scm
            }
        }

        // Stage 2: Build the application using Maven
        stage('Build') {
            steps {
                echo '🔨 Building the application with Maven...'
                dir('backend') {
                    bat 'mvn clean compile -DskipTests'
                }
            }
        }

        // Stage 3: Run unit tests
        stage('Test') {
            steps {
                echo '🧪 Running unit tests...'
                dir('backend') {
                    bat 'mvn test'
                }
            }
            // Archive test results
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'backend/target/surefire-reports/*.xml'
                }
            }
        }

        // Stage 4: Package the application (create JAR)
        stage('Package') {
            steps {
                echo '📦 Packaging the application...'
                dir('backend') {
                    bat 'mvn package -DskipTests'
                }
            }
        }

        // Stage 5: Build Docker images
        stage('Docker Build') {
            steps {
                echo '🐳 Building Docker images...'
                bat 'docker-compose build'
            }
        }

        // Stage 6: Deploy using Docker Compose
        stage('Deploy') {
            steps {
                echo '🚀 Deploying with Docker Compose...'
                // Stop existing containers (if any)
                bat 'docker-compose down || true'
                // Start all services
                bat 'docker-compose up -d'
                echo '✅ Application deployed successfully!'
                echo '🌐 Access the application at: http://localhost'
            }
        }
    }

    // Post-build actions
    post {
        success {
            echo '🎉 Pipeline completed successfully!'
        }
        failure {
            echo '❌ Pipeline failed. Please check the logs.'
        }
        always {
            echo '📋 Pipeline execution finished.'
        }
    }
}
