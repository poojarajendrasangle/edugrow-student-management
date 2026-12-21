
// dataFetcher.js
// Fetches and processes student data using ES Modules.

// Function 1: Fetch student data asynchronously
export async function fetchStudentData() {
  try {
    const response = await fetch("./students.json");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const students = await response.json();

    if (!Array.isArray(students)) {
      throw new Error("Student data must be an array.");
    }

    return students;

  } catch (error) {
    console.error("Error fetching student data:", error);
    throw error;
  }
}

// Function 2: Process student data
export function processStudentData(students) {
  if (!Array.isArray(students)) {
    throw new Error("Invalid student data.");
  }

  return students.map((student) => ({
    ...student,
    grade: Number(student.grade)
  }));
}
