
export interface Student {
    id: number;
    name: string;
    grade: string;
    enrollment_date: string | Date;

    age?: number;
    gender?: string;
    class?: number | string;
    school?: string;
    district?: string;
    attendance?: number;
    marks?: number;
    status?: string;
}
