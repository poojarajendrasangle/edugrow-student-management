
export interface Student {
    id: number;
    name: string;
    grade: string | number;
    enrollment_date: string | Date;

    age?: number;
    class?: number;
    attendance?: number;
    marks?: number;
    gender?: string;
    school?: string;
    district?: string;
    enrollmentStatus?: string;
}
