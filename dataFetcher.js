
/**
 * @typedef {import("./types").Student} Student
 */

/**
 * Fetch student data from JSON.
 * @returns {Promise<Student[]>}
 */
export async function fetchStudentData() {
    const response = await fetch("./data/students.json");

    if (!response.ok) {
        throw new Error(`Unable to load students: ${response.status}`);
    }

    const students = await response.json();

    if (!Array.isArray(students)) {
        throw new Error("Student data must be an array.");
    }

    return processStudentData(students);
}

/**
 * Process and normalize student records.
 * @param {Student[]} students
 * @returns {Student[]}
 */
export function processStudentData(students) {
    return students.map((student) => ({
        ...student,
        id: Number(student.id),
        name: String(student.name || ""),
        grade: student.grade ?? student.class ?? "",
        enrollment_date: student.enrollment_date ?? "",
        age: Number(student.age || 0),
        class: Number(student.class || 0),
        attendance: Number(student.attendance || 0),
        marks: Number(student.marks || 0),
        gender: String(student.gender || ""),
        school: String(student.school || ""),
        district: String(student.district || ""),
        enrollmentStatus: String(student.enrollmentStatus || "")
    }));
}
