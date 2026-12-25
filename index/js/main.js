// main.js
// Uses the typed functions from dataFetcher.js and shows type safety.

import { fetchStudents, filterByGrade, sortByName, findStudentById } from "./dataFetcher.js";

/** @typedef {import('./types').Student} Student */

async function run() {
  /** @type {Student[]} */
  const students = await fetchStudents();
  console.log("Total students:", students.length);

  console.log("Sorted by name:");
  sortByName(students).forEach((s) => {
    console.log(`  #${s.id} ${s.name} | Grade ${s.grade} | Enrolled ${s.enrollment_date}`);
  });

  console.log("Grade 7 students:", filterByGrade(students, "7").map((s) => s.name));

  const student = findStudentById(students, 1);
  if (student) {
    console.log("Student 1:", student.name);

    // TYPE SAFETY DEMO: "gradee" is a typo. TypeScript reports an error here,
    // so the mistake is caught while coding. "@ts-expect-error" tells the
    // compiler we know this line is wrong, so the check still passes.
    // @ts-expect-error Property 'gradee' does not exist on type 'Student'.
    console.log(student.gradee);
  }
}

run();