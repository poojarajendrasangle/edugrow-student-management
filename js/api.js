// api.js
// Responsible only for fetching data. It knows nothing about the page (DOM).

// Path is relative to index.html (the page that loads the scripts).
export const STUDENTS_URL = "data/students.json";

/**
 * Fetches the student list from a JSON file.
 * @param {string} url - Path or URL of the JSON file.
 * @returns {Promise<Array<Object>>} Array of student objects.
 * @throws {Error} With a friendly message for HTTP, network or JSON problems.
 */
export async function fetchStudents(url = STUDENTS_URL) {
  let response;

  // 1. Network errors (offline, server not running, file:// blocked) throw here.
  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error(
      "Network error: could not reach the data file. Check your internet " +
        "connection and make sure the project is running with Live Server."
    );
  }

  // 2. HTTP errors (404, 500...) do NOT throw in fetch, so we check response.ok.
  if (!response.ok) {
    throw new Error(
      `HTTP error ${response.status}: could not load "${url}" (${response.statusText || "unknown error"}).`
    );
  }

  // 3. Convert the response body from JSON text to a JavaScript array.
  let data;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error("Data error: students.json is not valid JSON.");
  }

  if (!Array.isArray(data)) {
    throw new Error("Data error: students.json must contain a list of students.");
  }

  return data;
}

/**
 * Same as fetchStudents but a short helper name for "get all students".
 * Kept separate so other modules can reuse a clear, readable function name.
 */
export async function getAllStudents() {
  return fetchStudents(STUDENTS_URL);
}
