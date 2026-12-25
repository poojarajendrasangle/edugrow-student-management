// dataFetcher.js
// Fetches and processes student data. Every value is typed with the
// Student interface that is defined in types.ts.

/** @typedef {import('./types').Student} Student */

/** @type {Student[]} Built-in sample data, used if the JSON file cannot be fetched. */
const sampleStudents = [
  { id: 1, name: "Aarav Sharma", grade: "7", enrollment_date: "2024-06-10" },
  { id: 2, name: "Ananya Verma", grade: "8", enrollment_date: "2023-06-12" },
  { id: 3, name: "Priya Kumari", grade: "6", enrollment_date: "2024-06-14" },
  { id: 4, name: "Rohan Meena", grade: "10", enrollment_date: "2021-07-01" },
  { id: 5, name: "Fatima Beevi", grade: "7", enrollment_date: "2024-06-11" },
];

/**
 * Fetches students from a JSON file. Falls back to sample data on any error.
 * @param {string} [url] - Location of the JSON file.
 * @returns {Promise<Student[]>} A list of typed students.
 */
export async function fetchStudents(url = "data/students.json") {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    /** @type {Student[]} */
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn("Could not fetch JSON, using sample data instead.");
    return sampleStudents;
  }
}

/**
 * Finds students of one grade.
 * @param {Student[]} students
 * @param {string} grade
 * @returns {Student[]}
 */
export function filterByGrade(students, grade) {
  return students.filter((student) => student.grade === grade);
}

/**
 * Sorts students by name (A to Z) without changing the original list.
 * @param {Student[]} students
 * @returns {Student[]}
 */
export function sortByName(students) {
  return [...students].sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Finds one student by id.
 * @param {Student[]} students
 * @param {number} id
 * @returns {Student | undefined}
 */
export function findStudentById(students, id) {
  return students.find((student) => student.id === id);
}