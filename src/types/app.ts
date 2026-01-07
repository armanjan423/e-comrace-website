export interface Note {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  semester_id: string;
  name: string;
  credits: number;
  grade: string;
}

export interface Semester {
  id: string;
  name: string;
  courses: Course[];
  gpa?: number;
}

export interface CalculatorHistory {
  expression: string;
  result: string;
  timestamp: string;
}
