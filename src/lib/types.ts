export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';

export const ALL_DAYS: Day[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const WEEKDAYS: Day[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export interface TimeSlot {
  id: string;
  start: string;
  end: string;
}

// ─── Course Data Model ───

export interface Course {
  id: string;
  name: string;
  shortName: string;
  code: string;
  creditHours: number;
  isLab: boolean;
  parentCourseId?: string; // labs reference their parent lecture
}

export interface ScheduleEntry {
  day: Day;
  slotIndex: number;
  room: string;
}

export interface CourseOffering {
  id: string;
  courseId: string;
  teacher: string;
  section: string;
  schedule: ScheduleEntry[];
}

// ─── Clash Detection ───

export interface Clash {
  id: string;
  courseId1: string;
  courseId2: string;
  offeringId1: string;
  offeringId2: string;
  day: Day;
  slotIndex: number;
  message: string;
}

// ─── Timetable ───

export interface TimetableEntry {
  id: string;
  courseTitle: string;
  shortName: string;
  teacher: string;
  room: string;
  type: 'lecture' | 'lab';
  notes: string;
  slotSpan: number;
  offeringId?: string;
  courseId?: string;
}

export interface CellPosition {
  day: Day;
  slotIndex: number;
}

export interface TimetableData {
  id: string;
  sectionName: string;
  templateName: string;
  days: Day[];
  timeSlots: TimeSlot[];
  entries: Record<string, TimetableEntry>;
  createdAt: string;
  updatedAt: string;
}

export interface Template {
  id: string;
  name: string;
  days: Day[];
  timeSlots: TimeSlot[];
}

export interface Section {
  id: string;
  name: string;
}

export interface Conflict {
  id: string;
  type: 'overlap' | 'teacher' | 'room';
  message: string;
  cells: CellPosition[];
}

export interface HistorySnapshot {
  entries: Record<string, TimetableEntry>;
  timestamp: number;
}
