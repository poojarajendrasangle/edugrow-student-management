# EduGrow India – Student Data Fetching and Processing System

A beginner-friendly student dashboard for **EduGrow India**, an NGO working to improve rural education across India. Student data is fetched from a JSON file, processed by reusable ES Modules, and shown in a responsive blue-and-white interface.

## Internship Task Details

| Item | Value |
| --- | --- |
| Internship | Full Stack Development – Internectual |
| Sprint | 2 |
| Ticket ID | FSD-103-W2-01 |
| Task | Create ES Module for Data Fetching and Processing |
| Organization | EduGrow India |

## Objectives

- Use JavaScript ES Modules with named exports and imports.
- Fetch JSON data with the Fetch API and `async/await`.
- Process data: averages, counts, filtering, searching and sorting.
- Show loading states, error messages and empty results.
- Update the page with DOM manipulation, without reloading.

## Technologies Used

HTML5, CSS3, Vanilla JavaScript (ES6+), ES Modules, Fetch API, JSON. No frameworks, no backend, no database.

## Folder Structure

```
edugrow-student-management/
├── index.html              Page structure (header, cards, filters, table)
├── README.md               This documentation
├── css/
│   └── style.css           Blue/white theme and responsive layout
├── js/
│   ├── main.js             Entry point: connects all modules and events
│   ├── api.js              Fetches students.json (with error handling)
│   ├── studentProcessor.js Pure functions: stats, filter, search, sort
│   └── ui.js               DOM functions: table, cards, loading, errors
└── data/
    └── students.json       20 fictional students
```

## Features

- Header with EduGrow India branding and a Student Dashboard heading.
- Four statistic cards: total students, enrolled students, average marks, average attendance.
- Search by student name (case-insensitive, updates as you type).
- Filter by class and by district (dropdowns are built from the data).
- Filter by "marks above" a value.
- Sort by name A to Z or Z to A.
- Reset button to clear all controls.
- Loading indicator, error message with "Try Again" button, and an empty-results message.
- Responsive: table on desktop, scrollable on tablet, stacked cards on mobile.
- Statistic cards always describe the students currently shown (after filters).

## How JavaScript ES Modules Work in This Project

Each `.js` file is a **module** with its own private scope. A module shares only what it marks with `export`, and another module reads it with `import`.

```
main.js ──imports──> api.js               (fetchStudents)
        ──imports──> studentProcessor.js  (filter/search/sort/stat functions)
        ──imports──> ui.js                (render and message functions)
```

- `index.html` loads only one file: `<script type="module" src="js/main.js"></script>`.
- The browser then loads the other modules automatically from the `import` lines.
- Imports use **named exports**, e.g. `import { fetchStudents } from "./api.js";` (the `.js` extension and `./` are required in the browser).
- Module scripts are deferred, so the HTML is ready before `main.js` runs.
- Modules need a web server. They do not work over `file://`.

## How to Run the Project (VS Code Live Server)

1. Install **VS Code** and the **Live Server** extension (by Ritwick Dey).
2. Open VS Code → **File → Open Folder** → choose `edugrow-student-management`.
3. Right-click `index.html` → **Open with Live Server** (or click **Go Live** at the bottom right).
4. The browser opens at `http://127.0.0.1:5500/` and the dashboard loads.

> Do not double-click `index.html`. Opening it with `file://` blocks `fetch()` and ES Modules, and the page will show an error.

## How the Fetch API Is Used

In `js/api.js`:

```js
const response = await fetch("data/students.json"); // 1. request the file
if (!response.ok) throw new Error("HTTP error ...");  // 2. HTTP errors (404, 500)
const students = await response.json();                // 3. JSON text -> JS array
```

- A `try/catch` around `fetch` handles **network errors**.
- `response.ok` handles **HTTP errors**, because `fetch` does not throw for 404/500.
- A second `try/catch` around `response.json()` handles **invalid JSON**.
- `main.js` catches the thrown error and passes its message to `showError()`.

## Expected Output

- On load: a spinner reads "Loading student data...", then the dashboard appears.
- Cards (all 20 students): Total 20, Enrolled 16, Average Marks 73.1, Average Attendance 85.5%.
- A table of 20 students sorted A to Z.
- Typing "an" in search shows only matching names; "zzz" shows "No students found."
- Choosing a class or district updates the table and cards instantly, with no page reload.
- If `data/students.json` is missing, a red error box appears with a "Try Again" button.

## Student Data Fields

`id`, `name`, `age`, `gender`, `class`, `school`, `district`, `attendance`, `marks`, `enrollmentStatus`. All data is fictional.
