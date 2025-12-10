export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  parentId?: string;
}

export interface Report {
  id: string;
  studentId: string;
  date: string;
  mood: string;
  notes?: string;
  photos: string[];
}
