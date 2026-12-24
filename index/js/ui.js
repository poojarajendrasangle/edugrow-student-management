
const $ = id => document.getElementById(id);

export function showLoading(show) {
  $("loading").hidden = !show;
}

export function showError(message) {
  $("error-section").hidden = false;
  $("error-text").textContent = message;
}

export function hideError() {
  $("error-section").hidden = true;
  $("error-text").textContent = "";
}

export function showContent(show) {
  $("dashboard-content").hidden = !show;
}

export function populateSelect(id, values, defaultLabel, formatter = value => value) {
  const select = $(id);

  select.innerHTML = "";

  const defaultOption = document.createElement("option");
  defaultOption.value = "all";
  defaultOption.textContent = defaultLabel;
  select.appendChild(defaultOption);

  values.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = formatter(value);
    select.appendChild(option);
  });
}

export function updateStudentList(students, totalStudents, statistics) {
  $("stat-total").textContent = statistics.total;
  $("stat-enrolled").textContent = statistics.enrolled;
  $("stat-marks").textContent = statistics.averageMarks;
  $("stat-attendance").textContent =
    `${statistics.averageAttendance}%`;

  $("result-count").textContent =
    `Showing ${students.length} of ${totalStudents} students`;

  const tbody = $("student-table-body");
  tbody.innerHTML = "";

  students.forEach(student => {
    const row = document.createElement("tr");

    const columns = [
      ["ID", student.id],
      ["Name", student.name],
      ["Age", student.age],
      ["Gender", student.gender],
      ["Class", student.class],
      ["School", student.school],
      ["District", student.district],
      ["Attendance", `${student.attendance}%`],
      ["Marks", student.marks],
      ["Status", student.enrollmentStatus]
    ];

    columns.forEach(([label, value]) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      cell.setAttribute("data-label", label);

      if (label === "Status") {
        const badge = document.createElement("span");
        badge.className =
          value === "Enrolled"
            ? "badge badge-success"
            : "badge badge-warning";

        badge.textContent = value;
        cell.textContent = "";
        cell.appendChild(badge);
      }

      row.appendChild(cell);
    });

    tbody.appendChild(row);
  });

  $("empty-message").hidden = students.length !== 0;
  $("table-wrapper").hidden = students.length === 0;
}
