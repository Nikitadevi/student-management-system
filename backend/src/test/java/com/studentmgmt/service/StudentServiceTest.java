package com.studentmgmt.service;

import com.studentmgmt.model.Student;
import com.studentmgmt.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit tests for StudentService.
 * Uses Mockito to mock the repository layer.
 */
@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    private Student testStudent;

    @BeforeEach
    void setUp() {
        testStudent = new Student("John", "Doe", "john.doe@example.com", "Computer Science");
        testStudent.setId(1L);
    }

    @Test
    @DisplayName("Should return all students")
    void getAllStudents() {
        Student student2 = new Student("Jane", "Smith", "jane.smith@example.com", "Mathematics");
        when(studentRepository.findAll()).thenReturn(Arrays.asList(testStudent, student2));

        List<Student> students = studentService.getAllStudents();

        assertEquals(2, students.size());
        verify(studentRepository, times(1)).findAll();
    }

    @Test
    @DisplayName("Should return student by ID")
    void getStudentById() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(testStudent));

        Optional<Student> found = studentService.getStudentById(1L);

        assertTrue(found.isPresent());
        assertEquals("John", found.get().getFirstName());
    }

    @Test
    @DisplayName("Should create a new student")
    void createStudent() {
        when(studentRepository.existsByEmail(testStudent.getEmail())).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenReturn(testStudent);

        Student created = studentService.createStudent(testStudent);

        assertNotNull(created);
        assertEquals("John", created.getFirstName());
        verify(studentRepository, times(1)).save(testStudent);
    }

    @Test
    @DisplayName("Should throw exception when creating student with duplicate email")
    void createStudentDuplicateEmail() {
        when(studentRepository.existsByEmail(testStudent.getEmail())).thenReturn(true);

        assertThrows(RuntimeException.class, () -> studentService.createStudent(testStudent));
    }

    @Test
    @DisplayName("Should update an existing student")
    void updateStudent() {
        Student updatedDetails = new Student("John", "Updated", "john.updated@example.com", "Physics");
        when(studentRepository.findById(1L)).thenReturn(Optional.of(testStudent));
        when(studentRepository.save(any(Student.class))).thenReturn(testStudent);

        Student updated = studentService.updateStudent(1L, updatedDetails);

        assertNotNull(updated);
        verify(studentRepository, times(1)).save(any(Student.class));
    }

    @Test
    @DisplayName("Should delete a student")
    void deleteStudent() {
        when(studentRepository.existsById(1L)).thenReturn(true);
        doNothing().when(studentRepository).deleteById(1L);

        assertDoesNotThrow(() -> studentService.deleteStudent(1L));
        verify(studentRepository, times(1)).deleteById(1L);
    }

    @Test
    @DisplayName("Should throw exception when deleting non-existent student")
    void deleteStudentNotFound() {
        when(studentRepository.existsById(99L)).thenReturn(false);

        assertThrows(RuntimeException.class, () -> studentService.deleteStudent(99L));
    }
}
