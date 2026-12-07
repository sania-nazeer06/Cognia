export type UserRole = 'elder' | 'caregiver';

export type FontScale = 'normal' | 'large' | 'xlarge';

export interface DailyActivity {
  id: string;
  title: string;
  category: string;
  icon: string;
  completed: boolean;
  timeLabel?: string;
}

export interface ReminderItem {
  id: string;
  title: string;
  time: string;
  description: string;
  icon: string;
  completed: boolean;
  type: 'hydration' | 'medication' | 'walk' | 'reading' | 'tea';
}

export interface CaregiverNote {
  id: string;
  author: string;
  role: string;
  timestamp: string;
  content: string;
  moodTag?: 'Peaceful' | 'Active' | 'Gentle' | 'Needs Rest';
}

export interface RoutineScheduleItem {
  id: string;
  time: string;
  title: string;
  category: 'Morning' | 'Afternoon' | 'Evening';
  status: 'completed' | 'pending' | 'upcoming';
  icon: string;
  detail: string;
}

export interface MemoryCard {
  id: string;
  pairId: number;
  label: string;
  imageSrc: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface PatternSequenceItem {
  id: string;
  icon: string;
  label: string;
  colorClass: string;
  soundNote?: string;
}

export interface DeviceTelemetry {
  id: string;
  name: string;
  location: string;
  battery: string;
  status: 'Synced' | 'Pending Sync' | 'Retrying';
  lastPing: string;
}

