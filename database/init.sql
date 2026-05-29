-- =============================================
-- Student Management System - Database Setup
-- =============================================
-- This script runs automatically when the MySQL
-- container starts for the first time.

-- Create the database (if it doesn't exist)
CREATE DATABASE IF NOT EXISTS studentdb;

-- Use the studentdb database
USE studentdb;

-- Create the students table
CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert some sample data for testing
INSERT INTO students (first_name, last_name, email, department) VALUES
    ('Rahul', 'Sharma', 'rahul.sharma@example.com', 'Computer Science'),
    ('Priya', 'Patel', 'priya.patel@example.com', 'Mathematics'),
    ('Amit', 'Kumar', 'amit.kumar@example.com', 'Physics'),
    ('Sneha', 'Gupta', 'sneha.gupta@example.com', 'Computer Science'),
    ('Vikram', 'Singh', 'vikram.singh@example.com', 'Electronics');

-- Display confirmation message
SELECT 'Database initialized successfully!' AS status;
