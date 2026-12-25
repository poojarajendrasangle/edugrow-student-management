
import {
    fetchStudentData,
    processStudentData
} from "./dataFetcher.js";

import type { Student } from "./types.js";

async function main(): Promise<void> {
    try {
        const students: Student[] = await fetchStudentData();

        const processedStudents: Student[] =
            processStudentData(students);

        console.log("Student data loaded successfully!");
        console.log("Total students:", processedStudents.length);

        console.table(processedStudents);

        processedStudents.forEach((student: Student) => {
            console.log(
                `ID: ${student.id}, Name: ${student.name}, Grade: ${student.grade}`
            );
        });

    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error("Error:", error.message);
        } else {
            console.error("Unknown error:", error);
        }
    }
}

main();
