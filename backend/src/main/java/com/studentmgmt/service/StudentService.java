package com.studentmgmt.service;

import com.studentmgmt.model.Student;
import com.studentmgmt.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for Student operations.
 * 
 * This class contains the business logic for managing students.
 * It sits between the Controller (HTTP layer) and Repository (database layer).
 */
@Service
public class StudentService {

    // Inject the StudentRepository to access database operations
    private final StudentRepository studentRepository;

    @Autowired
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    /**
     * Get all students from the database.
     * @return List of all students
     */
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    /**
     * Get a single student by their ID.
     * @param id The student's ID
     * @return Optional containing the student if found
     */
    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    /**
     * Create a new student record.
     * @param student The student data to save
     * @return The saved student with generated ID
     * @throws RuntimeException if email already exists
     */
    public Student createStudent(Student student) {
        // Check if email already exists
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("A student with email '" + student.getEmail() + "' already exists.");
        }
        return studentRepository.save(student);
    }

    /**
     * Update an existing student's information.
     * @param id The ID of the student to update
     * @param studentDetails The new student data
     * @return The updated student
     * @throws RuntimeException if student not found
     */
    public Student updateStudent(Long id, Student studentDetails) {
        // Find the existing student or throw an error
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

        // Update the student's fields
        student.setFirstName(studentDetails.getFirstName());
        student.setLastName(studentDetails.getLastName());
        student.setEmail(studentDetails.getEmail());
        student.setDepartment(studentDetails.getDepartment());

        // Save and return the updated student
        return studentRepository.save(student);
    }

    /**
     * Delete a student by their ID.
     * @param id The ID of the student to delete
     * @throws RuntimeException if student not found
     */
    public void deleteStudent(Long id) {
        // Check if student exists before deleting
        if (!studentRepository.existsById(id)) {
            throw new RuntimeException("Student not found with id: " + id);
        }
        studentRepository.deleteById(id);
    }
}
