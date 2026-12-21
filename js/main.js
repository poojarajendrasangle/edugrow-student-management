// main.js
// Entry point: connects api.js, studentProcessor.js and ui.js.

import { fetchStudents } from "./api.js";
import {
  filterByClass,
  filterByDistrict,
  searchStudentsByName,
  sortStudentsByName,
  filterByMarksAbove,
  getStatistics,
  getUniqueValues,
} from "./studentProcessor.js";
import {
  updateStudentList,
  showLoading,
  showError,
  hideError,
  showContent,
  populateSelect,
} from "./ui.js";

// All students loaded from the JSON file (never changed after loading).
let allStudents = [];

const $ = (id) => document.getElementById(id);

/** Reads the controls, applies every filter, and redraws the list. */
function applyFilters() {
  let result = allStudents;

  result = filterByClass(result, $("class-filter").value);
  result = filterByDistrict(result, $("district-filter").value);
  result = searchStudentsByName(result, $("search-input").value);

  const minMarks = $("marks-filter").value;
  if (minMarks !== "") {
    result = filterByMarksAbove(result, minMarks);
  }

  result = sortStudentsByName(result, $("sort-select").value);

  updateStudentList(result, allStudents.length, getStatistics(result));
}

/** Puts every control back to its default value. */
function resetFilters() {
  $("search-input").value = "";
  $("class-filter").value = "all";
  $("district-filter").value = "all";
  $("marks-filter").value = "";
  $("sort-select").value = "asc";
  applyFilters();
}

/** Fetches data, fills the dropdowns and shows the first list. */
async function loadStudents() {
  hideError();
  showContent(false);
  showLoading(true);

  try {
    allStudents = await fetchStudents();

    populateSelect("class-filter", getUniqueValues(allStudents, "class"), "All Classes", (c) => `Class ${c}`);
    populateSelect("district-filter", getUniqueValues(allStudents, "district"), "All Districts");

    showContent(true);
    applyFilters();
  } catch (error) {
    console.error(error);
    showError(error.message);
  } finally {
    showLoading(false);
  }
}

/** Connects all buttons and inputs (no inline onclick in the HTML). */
function setupEventListeners() {
  $("search-input").addEventListener("input", applyFilters);
  $("class-filter").addEventListener("change", applyFilters);
  $("district-filter").addEventListener("change", applyFilters);
  $("marks-filter").addEventListener("input", applyFilters);
  $("sort-select").addEventListener("change", applyFilters);
  $("reset-button").addEventListener("click", resetFilters);
  $("retry-button").addEventListener("click", loadStudents);
}

// Start when the page structure is ready (module scripts are deferred anyway).
setupEventListeners();
loadStudents();
