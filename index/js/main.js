
import { fetchStudentData } from "../dataFetcher.js";

import {
    filterByClass,
    filterByDistrict,
    searchStudentsByName,
    sortStudentsByName,
    filterByMarksAbove,
    getStatistics,
    getUniqueValues
} from "./studentProcessor.js";

import {
    updateStudentList,
    showLoading,
    showError,
    hideError,
    showContent,
    populateSelect
} from "./ui.js";

let allStudents = [];

const $ = (id) => document.getElementById(id);

function renderDynamicStudentList(students) {
    const container = $("student-list");

    if (!container) {
        console.error("student-list element is missing in index.html");
        return;
    }

    container.replaceChildren();

    students.forEach((student) => {
        const item = document.createElement("li");

        const name = document.createElement("strong");
        name.textContent = student.name;

        const grade = document.createElement("span");
        grade.textContent = `Grade ${student.class}`;

        item.append(name, grade);
        container.appendChild(item);
    });
}

function applyFilters() {
    let result = [...allStudents];

    result = filterByClass(result, $("class-filter").value);
    result = filterByDistrict(result, $("district-filter").value);

    result = searchStudentsByName(
        result,
        $("search-input").value
    );

    const minimumMarks = $("marks-filter").value;

    if (minimumMarks !== "") {
        result = filterByMarksAbove(result, minimumMarks);
    }

    result = sortStudentsByName(
        result,
        $("sort-select").value
    );

    updateStudentList(
        result,
        allStudents.length,
        getStatistics(result)
    );

    renderDynamicStudentList(result);
}

function resetFilters() {
    $("search-input").value = "";
    $("class-filter").value = "all";
    $("district-filter").value = "all";
    $("marks-filter").value = "";
    $("sort-select").value = "asc";

    applyFilters();
}

async function loadStudents() {
    hideError();
    showContent(false);
    showLoading(true);

    try {
        // Fetch and process student records.
        allStudents = await fetchStudentData();

        populateSelect(
            "class-filter",
            getUniqueValues(allStudents, "class"),
            "All Classes",
            (value) => `Class ${value}`
        );

        populateSelect(
            "district-filter",
            getUniqueValues(allStudents, "district"),
            "All Districts"
        );

        showContent(true);
        applyFilters();

    } catch (error) {
        console.error("Loading error:", error);

        const message = error instanceof Error
            ? error.message
            : "Unable to load student data.";

        showError(message);

    } finally {
        showLoading(false);
    }
}

function setupEventListeners() {
    $("search-input").addEventListener("input", applyFilters);
    $("class-filter").addEventListener("change", applyFilters);
    $("district-filter").addEventListener("change", applyFilters);
    $("marks-filter").addEventListener("input", applyFilters);
    $("sort-select").addEventListener("change", applyFilters);
    $("reset-button").addEventListener("click", resetFilters);
    $("retry-button").addEventListener("click", loadStudents);
}

setupEventListeners();
loadStudents();
