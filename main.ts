
import {
    fetchStudentData,
    processStudentData
} from "./dataFetcher.js";

import type { Student } from "./types.js";

// Load and process student information.
async function main(): Promise<void> {
    try {
        const students: Student[] = await fetchStudentData();

        const processedStudents: Student[] =
            processStudentData(students);

        console.log("Student data loaded successfully!");
        console.log("Total students:", processedStudents.length);

        console.table(processedStudents);

        // Type safety example
        processedStudents.forEach((student: Student) => {
            console.log(
                `ID: ${student.id}, Name: ${student.name}, Grade: ${student.grade}`
            );
        });

    } catch (error) {
        console.error("Error loading student data:", error);
    }
}

// Execute the main function.
main();
