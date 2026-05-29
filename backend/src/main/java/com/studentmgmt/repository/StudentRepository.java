package com.studentmgmt.repository;

import com.studentmgmt.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for Student entity.
 * 
 * Extends JpaRepository which provides built-in CRUD methods:
 *   - save()      : Create or update a student
 *   - findAll()   : Get all students
 *   - findById()  : Find student by ID
 *   - deleteById(): Delete student by ID
 *   - count()     : Count total students
 * 
 * Spring Data JPA automatically implements this interface at runtime.
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Custom query method: Find a student by email
    // Spring Data JPA generates the query from the method name
    Optional<Student> findByEmail(String email);

    // Check if a student exists with the given email
    boolean existsByEmail(String email);
}
