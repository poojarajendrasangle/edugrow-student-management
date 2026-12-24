
export function filterByClass(students, selectedClass) {
    if (!selectedClass || selectedClass === "all") return students;
    return students.filter(s => s.class === Number(selectedClass));
}

export function filterByDistrict(students, district) {
    if (!district || district === "all") return students;
    return students.filter(s => s.district === district);
}

export function searchStudentsByName(students, search) {
    const term = search.toLowerCase().trim();
    return students.filter(s => s.name.toLowerCase().includes(term));
}

export function sortStudentsByName(students, order) {
    return [...students].sort((a, b) =>
        order === "desc"
            ? b.name.localeCompare(a.name)
            : a.name.localeCompare(b.name)
    );
}

export function filterByMarksAbove(students, marks) {
    return students.filter(s => s.marks > Number(marks));
}

export function getStatistics(students) {
    const total = students.length;

    return {
        total,
        enrolled: students.filter(
            s => s.enrollmentStatus === "Enrolled"
        ).length,
        averageMarks: total
            ? (students.reduce((sum, s) => sum + s.marks, 0) / total).toFixed(1)
            : "0",
        averageAttendance: total
            ? (students.reduce((sum, s) => sum + s.attendance, 0) / total).toFixed(1)
            : "0"
    };
}

export function getUniqueValues(students, property) {
    return [...new Set(students.map(s => s[property]))]
        .filter(value => value !== undefined && value !== null)
        .sort((a, b) => typeof a === "number"
            ? a - b
            : String(a).localeCompare(String(b)));
}
