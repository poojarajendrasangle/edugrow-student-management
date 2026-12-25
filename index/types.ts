// types.ts
// Defines the shape (interface) of one student record for EduGrow India.

export interface Student {
  id: number;               // unique student number, e.g. 1
  name: string;             // full name, e.g. "Aarav Sharma"
  grade: string;            // class/grade, e.g. "7"
  enrollment_date: string;  // date text in YYYY-MM-DD format, e.g. "2024-06-15"
}