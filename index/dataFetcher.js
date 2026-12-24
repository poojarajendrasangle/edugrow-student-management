
/**
 * @typedef {import("./types").Student} Student
 */

/**
 * Fetch student records from JSON.
 * @returns {Promise<Student[]>}
 */
export async function fetchStudentData() {
    const response = await fetch("./data/students.json");

    if (!response.ok) {
        throw new Error(
            `Unable to load student data: ${response.status}`
        );
    }

    /** @type {Student[]} */
    const students = await response.json();

    if (!Array.isArray(students)) {
        throw new Error("Student data must be an array.");
    }

    return students;
}

/**
 * Process student records.
 * @param {Student[]} students
 * @returns {Student[]}
 */
export function processStudentData(students) {
    return students.map((student) => ({
        ...student,
        name: student.name || "Unknown Student",
        grade: String(student.grade || student.class || "Not Available"),
        enrollment_date: student.enrollment_date || ""
    }));
}
