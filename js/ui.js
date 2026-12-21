// ui.js
// Everything that changes what the user sees (DOM manipulation).

const $ = (id) => document.getElementById(id);

/** Builds one table row for a student. textContent keeps the data safe. */
function createStudentRow(student) {
  const row = document.createElement("tr");

  const cells = [
    ["ID", student.id],
    ["Name", student.name],
    ["Age", student.age],
    ["Gender", student.gender],
    ["Class", student.class],
    ["School", student.school],
    ["District", student.district],
    ["Attendance", `${student.attendance}%`],
    ["Marks", student.marks],
  ];

  cells.forEach(([label, value]) => {
    const td = document.createElement("td");
    td.dataset.label = label; // used by the mobile layout
    td.textContent = value;
    row.appendChild(td);
  });

  // Status gets a coloured badge.
  const statusCell = document.createElement("td");
  statusCell.dataset.label = "Status";
  const badge = document.createElement("span");
  badge.className =
    "badge " + (student.enrollmentStatus === "Enrolled" ? "badge-success" : "badge-warning");
  badge.textContent = student.enrollmentStatus;
  statusCell.appendChild(badge);
  row.appendChild(statusCell);

  return row;
}

/** Shows the given students in the table body (replaces old rows). */
export function renderStudentTable(students) {
  const body = $("student-table-body");
  body.replaceChildren(...students.map(createStudentRow));
}

/** Shows "Showing X of Y students" under the filters. */
export function displayStudentCount(shown, total) {
  $("result-count").textContent = `Showing ${shown} of ${total} students`;
}

/** Updates the four dashboard cards. */
export function displayStatistics(stats) {
  $("stat-total").textContent = stats.total;
  $("stat-enrolled").textContent = stats.enrolled;
  $("stat-marks").textContent = stats.averageMarks;
  $("stat-attendance").textContent = `${stats.averageAttendance}%`;
}

/** Shows or hides the loading indicator. */
export function showLoading(isLoading, message = "Loading student data...") {
  $("loading").hidden = !isLoading;
  $("loading-text").textContent = message;
}

/** Shows an error message (and the retry button). */
export function showError(message) {
  $("error-text").textContent = message;
  $("error-section").hidden = false;
}

/** Hides the error section. */
export function hideError() {
  $("error-section").hidden = true;
  $("error-text").textContent = "";
}

/** Shows or hides the "no students found" message. */
export function showEmptyMessage(isEmpty) {
  $("empty-message").hidden = !isEmpty;
  $("table-wrapper").hidden = isEmpty;
}

/** Hides the dashboard content (used when loading failed). */
export function showContent(isVisible) {
  $("dashboard-content").hidden = !isVisible;
}

/** Fills a <select> with options. The first option is "All ...". */
export function populateSelect(selectId, values, allLabel, formatLabel = (v) => v) {
  const select = $(selectId);
  select.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = allLabel;
  select.appendChild(allOption);

  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = formatLabel(value);
    select.appendChild(option);
  });
}

/**
 * One call that refreshes the whole list area:
 * table, counts, statistics and the empty-results message.
 */
export function updateStudentList(students, totalStudents, stats) {
  renderStudentTable(students);
  displayStudentCount(students.length, totalStudents);
  displayStatistics(stats);
  showEmptyMessage(students.length === 0);
}
