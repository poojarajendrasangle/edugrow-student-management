// studentProcessor.js
// Pure data functions: they take arrays in and return new values.
// They never touch the page and never change the original array.

/** Rounds a number to 1 decimal place. */
function round1(value) {
  return Math.round(value * 10) / 10;
}

/** Average of the "marks" field. Returns 0 for an empty list. */
export function calculateAverageMarks(students) {
  if (students.length === 0) return 0;
  const total = students.reduce((sum, s) => sum + s.marks, 0);
  return round1(total / students.length);
}

/** Average of the "attendance" field (percentage). Returns 0 for an empty list. */
export function calculateAverageAttendance(students) {
  if (students.length === 0) return 0;
  const total = students.reduce((sum, s) => sum + s.attendance, 0);
  return round1(total / students.length);
}

/** Students of one class. Pass "all" (or nothing) to get everyone. */
export function filterByClass(students, className) {
  if (className === undefined || className === null || className === "all") {
    return [...students];
  }
  return students.filter((s) => String(s.class) === String(className));
}

/** Students of one district. Pass "all" (or nothing) to get everyone. */
export function filterByDistrict(students, district) {
  if (!district || district === "all") return [...students];
  return students.filter((s) => s.district === district);
}

/** Case-insensitive search of student names. Empty text returns everyone. */
export function searchStudentsByName(students, searchText) {
  const query = (searchText || "").trim().toLowerCase();
  if (query === "") return [...students];
  return students.filter((s) => s.name.toLowerCase().includes(query));
}

/** Sorts by name. direction: "asc" (A-Z, default) or "desc" (Z-A). */
export function sortStudentsByName(students, direction = "asc") {
  const sorted = [...students].sort((a, b) => a.name.localeCompare(b.name));
  return direction === "desc" ? sorted.reverse() : sorted;
}

/** Students whose marks are strictly above the given value. */
export function filterByMarksAbove(students, minMarks) {
  const limit = Number(minMarks);
  if (Number.isNaN(limit)) return [...students];
  return students.filter((s) => s.marks > limit);
}

/** Total students and how many have enrollmentStatus "Enrolled". */
export function countStudents(students) {
  return {
    total: students.length,
    enrolled: students.filter((s) => s.enrollmentStatus === "Enrolled").length,
  };
}

/** Unique, sorted list of values for a field (used to fill the dropdowns). */
export function getUniqueValues(students, field) {
  const values = [...new Set(students.map((s) => s[field]))];
  return values.sort((a, b) =>
    typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b))
  );
}

/** Bundles all statistics shown on the dashboard cards. */
export function getStatistics(students) {
  const { total, enrolled } = countStudents(students);
  return {
    total,
    enrolled,
    averageMarks: calculateAverageMarks(students),
    averageAttendance: calculateAverageAttendance(students),
  };
}
