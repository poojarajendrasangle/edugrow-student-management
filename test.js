
import {
  fetchStudentData,
  processStudentData
} from "./dataFetcher.js";

async function testStudentData() {
  try {
    const students = await fetchStudentData();

    const processedStudents = processStudentData(students);

    console.log("Total Students:", processedStudents.length);
    console.log("Student Data:", processedStudents);

  } catch (error) {
    console.error(error.message);
  }
}

testStudentData();
