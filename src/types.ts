export type EventCategory = 
  | 'deadline' 
  | 'exam' 
  | 'test_pe' 
  | 'homework' 
  | 'lecture' 
  | 'briefing' 
  | 'holiday';

export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface EvaluationItem {
  activity: string;
  type: string;
  weight: string;
  timing: string;
  location: string;
  aids: string;
  evaluator?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  shortName: string;
  color: {
    bg: string;
    text: string;
    border: string;
    badge: string;
    hex: string;
    gradient: string;
  };
  professor?: string;
  credits?: number;
  description: string;
  evaluationScheme: EvaluationItem[];
}

export interface AgendaItem {
  id: string;
  courseId: string;
  courseName: string;
  title: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  time?: string; // e.g. "23:59", "2u + 1u", "09:00"
  weekNumber: number | null; // 1 to 12, or null for holidays/exams
  description?: string;
  weight?: string;
  location?: string;
  group?: string; // e.g. "Alle groepen", "1POM & ICM", "1EPM A/B/C", "1EPM D/E/F"
  tags?: string[];
  priority: Priority;
  completed: boolean;
  sourceFile?: string;
  isCustom?: boolean;
}

export interface AcademicWeek {
  weekNumber: number;
  name: string;
  startDate: string;
  endDate: string;
  isHoliday?: boolean;
  holidayName?: string;
}

export interface UploadedFileRecord {
  id: string;
  name: string;
  uploadDate: string;
  size: number;
  type: string;
  extractedItemsCount: number;
  previewUrl?: string;
}
