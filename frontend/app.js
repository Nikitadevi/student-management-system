/**
 * Student Management System - Frontend Application
 * 
 * This file handles all frontend logic:
 *  - Fetching student data from the REST API
 *  - Rendering the student table
 *  - CRUD operations (Add, View, Update, Delete)
 *  - Search/filter functionality
 *  - Toast notifications
 */

// ===================================
// Configuration
// ===================================

// API Base URL - points to the backend service
// When running in Docker, nginx proxies /api/* requests to the backend
const API_BASE_URL = '/api/students';

// Store all students locally for search/filter
let allStudents = [];

// Track which student is being deleted
let deleteStudentId = null;

// ===================================
// Initialize Application
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Load students when the page loads
    fetchStudents();
});

// ===================================
// API Functions (CRUD Operations)
// ===================================

/**
 * Fetch all students from the backend API.
 * Updates the table and stats after fetching.
 */
async function fetchStudents() {
    showLoading(true);
    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) throw new Error('Failed to fetch students');
        
        allStudents = await response.json();
        renderStudents(allStudents);
        updateStats(allStudents);
    } catch (error) {
        console.error('Error fetching students:', error);
        showToast('Failed to load students. Is the backend running?', 'error');
        renderStudents([]);
    } finally {
        showLoading(false);
    }
}

/**
 * Create a new student via POST request.
 * @param {Object} studentData - The student data to send
 */
async function createStudent(studentData) {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to create student');
        }

        showToast('Student added successfully!', 'success');
        closeModal();
        fetchStudents(); // Refresh the table
    } catch (error) {
        showToast(error.message, 'error');
    }
}

/**
 * Update an existing student via PUT request.
 * @param {number} id - The student's ID
 * @param {Object} studentData - The updated student data
 */
async function updateStudent(id, studentData) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to update student');
        }

        showToast('Student updated successfully!', 'success');
        closeModal();
        fetchStudents(); // Refresh the table
    } catch (error) {
        showToast(error.message, 'error');
    }
}

/**
 * Delete a student via DELETE request.
 * @param {number} id - The student's ID to delete
 */
async function deleteStudent(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Failed to delete student');

        showToast('Student deleted successfully!', 'success');
        fetchStudents(); // Refresh the table
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// ===================================
// UI Rendering Functions
// ===================================

/**
 * Render the student table with the given data.
 * @param {Array} students - Array of student objects
 */
function renderStudents(students) {
    const tbody = document.getElementById('studentTableBody');
    const table = document.getElementById('studentTable');
    const emptyState = document.getElementById('emptyState');

    // Show empty state if no students
    if (students.length === 0) {
        table.style.display = 'none';
        emptyState.style.display = 'flex';
        return;
    }

    table.style.display = 'table';
    emptyState.style.display = 'none';

    // Build table rows HTML
    tbody.innerHTML = students.map((student, index) => `
        <tr style="animation-delay: ${index * 0.05}s">
            <td><span style="color: var(--text-muted); font-weight: 600;">#${student.id}</span></td>
            <td><span class="student-name">${escapeHtml(student.firstName)} ${escapeHtml(student.lastName)}</span></td>
            <td><span class="student-email">${escapeHtml(student.email)}</span></td>
            <td>${student.department ? `<span class="student-department">${escapeHtml(student.department)}</span>` : '<span style="color: var(--text-muted)">—</span>'}</td>
            <td>
                <div class="actions-cell">
                    <button class="btn-icon edit" onclick="openEditModal(${student.id})" title="Edit student">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="btn-icon delete" onclick="openDeleteModal(${student.id}, '${escapeHtml(student.firstName)} ${escapeHtml(student.lastName)}')" title="Delete student">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

/**
 * Update dashboard statistics.
 * @param {Array} students - Array of student objects
 */
function updateStats(students) {
    // Total students
    document.getElementById('statTotal').textContent = students.length;
    document.getElementById('studentCount').textContent = `${students.length} Student${students.length !== 1 ? 's' : ''}`;

    // Unique departments
    const departments = new Set(students.map(s => s.department).filter(Boolean));
    document.getElementById('statDepartments').textContent = departments.size;
}

// ===================================
// Modal Functions
// ===================================

/**
 * Open the modal for adding a new student.
 */
function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add New Student';
    document.getElementById('btnSubmit').textContent = 'Add Student';
    document.getElementById('studentId').value = '';
    document.getElementById('studentForm').reset();
    document.getElementById('modalOverlay').style.display = 'flex';
}

/**
 * Open the modal for editing an existing student.
 * Pre-fills the form with the student's current data.
 * @param {number} id - The student's ID
 */
function openEditModal(id) {
    const student = allStudents.find(s => s.id === id);
    if (!student) return;

    document.getElementById('modalTitle').textContent = 'Edit Student';
    document.getElementById('btnSubmit').textContent = 'Update Student';
    document.getElementById('studentId').value = student.id;
    document.getElementById('firstName').value = student.firstName;
    document.getElementById('lastName').value = student.lastName;
    document.getElementById('email').value = student.email;
    document.getElementById('department').value = student.department || '';
    document.getElementById('modalOverlay').style.display = 'flex';
}

/**
 * Close the add/edit modal.
 */
function closeModal() {
    document.getElementById('modalOverlay').style.display = 'none';
    document.getElementById('studentForm').reset();
}

/**
 * Open the delete confirmation modal.
 * @param {number} id - The student's ID
 * @param {string} name - The student's full name
 */
function openDeleteModal(id, name) {
    deleteStudentId = id;
    document.getElementById('deleteStudentName').textContent = name;
    document.getElementById('deleteModalOverlay').style.display = 'flex';
}

/**
 * Close the delete confirmation modal.
 */
function closeDeleteModal() {
    document.getElementById('deleteModalOverlay').style.display = 'none';
    deleteStudentId = null;
}

/**
 * Confirm and execute student deletion.
 */
function confirmDelete() {
    if (deleteStudentId) {
        deleteStudent(deleteStudentId);
        closeDeleteModal();
    }
}

// ===================================
// Form Handling
// ===================================

/**
 * Handle form submission for both add and edit operations.
 * @param {Event} event - The form submit event
 */
function handleFormSubmit(event) {
    event.preventDefault();

    // Gather form data
    const studentData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        department: document.getElementById('department').value.trim()
    };

    const studentId = document.getElementById('studentId').value;

    if (studentId) {
        // Update existing student
        updateStudent(parseInt(studentId), studentData);
    } else {
        // Create new student
        createStudent(studentData);
    }
}

// ===================================
// Search / Filter
// ===================================

/**
 * Filter students based on search input.
 * Searches across name, email, and department fields.
 */
function filterStudents() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();

    if (!searchTerm) {
        renderStudents(allStudents);
        return;
    }

    const filtered = allStudents.filter(student =>
        student.firstName.toLowerCase().includes(searchTerm) ||
        student.lastName.toLowerCase().includes(searchTerm) ||
        student.email.toLowerCase().includes(searchTerm) ||
        (student.department && student.department.toLowerCase().includes(searchTerm))
    );

    renderStudents(filtered);
}

// ===================================
// Utility Functions
// ===================================

/**
 * Show or hide the loading overlay.
 * @param {boolean} show - Whether to show the loading overlay
 */
function showLoading(show) {
    document.getElementById('loadingOverlay').style.display = show ? 'flex' : 'none';
}

/**
 * Show a toast notification.
 * @param {string} message - The message to display
 * @param {string} type - 'success' or 'error'
 */
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    // Choose icon based on type
    const iconSvg = type === 'success'
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';

    toast.innerHTML = `
        <span class="toast-icon">${iconSvg}</span>
        <span class="toast-message">${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);

    // Auto-remove after 4 seconds
    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

/**
 * Escape HTML to prevent XSS attacks.
 * @param {string} text - The text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Close modals when clicking outside
document.addEventListener('click', (event) => {
    if (event.target.id === 'modalOverlay') closeModal();
    if (event.target.id === 'deleteModalOverlay') closeDeleteModal();
});

// Close modals with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeModal();
        closeDeleteModal();
    }
});
