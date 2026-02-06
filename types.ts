
export interface LogEntry {
  id: string;
  dayNumber: number;
  date: string;
  content: string;
  links: string;
  screenshot?: string; // Base64 string
  timestamp: number;
}

export interface Profile {
  name: string;
  handle: string;
  bio: string;
}

export interface Challenge {
  title: string;
  startDate: string; // ISO string
  targetDays: number;
}

export type ViewMode = 'builder' | 'public';
