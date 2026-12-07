import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { DailyActivity, ReminderItem, CaregiverNote, DeviceTelemetry, RoutineScheduleItem } from '../types';

interface CogniaContextType {
  activities: DailyActivity[];
  toggleActivity: (id: string) => void;
  nextReminder: ReminderItem;
  markReminderDone: () => void;
  caregiverNotes: CaregiverNote[];
  addCaregiverNote: (content: string, moodTag?: CaregiverNote['moodTag']) => void;
  routineSchedule: RoutineScheduleItem[];
  toggleRoutineStatus: (id: string) => void;
  devices: DeviceTelemetry[];
  language: string;
  setLanguage: (lang: string) => void;
}

const defaultActivities: DailyActivity[] = [
  { id: '1', title: 'Morning Stroll & Breathing', category: 'Gentle Physical', icon: 'directions_walk', completed: true, timeLabel: '8:30 AM' },
  { id: '2', title: 'Memory Match Game (5 mins)', category: 'Mind Game', icon: 'filter_vintage', completed: true, timeLabel: '10:00 AM' },
  { id: '3', title: 'Morning Hydration', category: 'Wellness', icon: 'local_cafe', completed: true, timeLabel: '11:15 AM' },
  { id: '4', title: 'Afternoon Herbal Tea', category: 'Routine', icon: 'tea', completed: false, timeLabel: '2:30 PM' },
  { id: '5', title: 'Evening Memory Companion Story', category: 'Connection', icon: 'auto_stories', completed: false, timeLabel: '5:30 PM' },
];

const defaultReminder: ReminderItem = {
  id: 'rem-tea',
  title: 'Hydration & Green Tea',
  time: '2:30 PM',
  description: 'Remember to enjoy a warm glass of water or soothing herbal tea.',
  icon: 'local_cafe',
  completed: false,
  type: 'tea',
};

const defaultNotes: CaregiverNote[] = [
  {
    id: 'n-1',
    author: 'Priya Raman',
    role: 'Daughter (Caregiver)',
    timestamp: 'Today, 11:20 AM',
    content: 'Auntie Meera enjoyed her morning walk around the veranda. She was in bright spirits and matched all flower cards with ease.',
    moodTag: 'Peaceful',
  },
  {
    id: 'n-2',
    author: 'Dr. Arvind Sharma',
    role: 'Visiting Geriatric Specialist',
    timestamp: 'Yesterday, 4:15 PM',
    content: 'Cognitive engagement remains wonderfully stable. Continue the unpressured daily recall routine.',
    moodTag: 'Active',
  },
];

const defaultRoutines: RoutineScheduleItem[] = [
  { id: 'r1', time: '08:00 AM', title: 'Gentle Waking & Warm Water', category: 'Morning', status: 'completed', icon: 'wb_sunny', detail: 'Warm water with tulsi leaves' },
  { id: 'r2', time: '09:00 AM', title: 'Breakfast & Morning Vitamins', category: 'Morning', status: 'completed', icon: 'restaurant', detail: 'Idli with mild sambar & multivitamin' },
  { id: 'r3', time: '10:00 AM', title: 'Daily Mind Game Session', category: 'Morning', status: 'completed', icon: 'psychology', detail: 'Memory Match on tablet (5 mins)' },
  { id: 'r4', time: '02:30 PM', title: 'Afternoon Hydration & Tea', category: 'Afternoon', status: 'pending', icon: 'local_cafe', detail: 'Chamomile or mild green tea' },
  { id: 'r5', time: '05:00 PM', title: 'Veranda Walk with Family', category: 'Evening', status: 'upcoming', icon: 'park', detail: '15 minutes quiet strolling' },
  { id: 'r6', time: '08:30 PM', title: 'Evening Medication & Relaxation', category: 'Evening', status: 'upcoming', icon: 'bedtime', detail: 'Calm ambient music & rest' },
];

const defaultDevices: DeviceTelemetry[] = [
  { id: 'd-1', name: 'Living Room Tablet', location: 'Living Room Sofa', battery: '88%', status: 'Synced', lastPing: 'Just now' },
  { id: 'd-2', name: 'Kitchen Wall Companion', location: 'Kitchen Counter', battery: '100% (Plugged in)', status: 'Synced', lastPing: '2 mins ago' },
  { id: 'd-3', name: 'Caregiver Mobile Hub (Priya)', location: 'Remote / Cellular', battery: '76%', status: 'Synced', lastPing: '1 min ago' },
];

const CogniaContext = createContext<CogniaContextType | undefined>(undefined);

export const CogniaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();

  const [activities, setActivities] = useState<DailyActivity[]>(() => {
    const saved = localStorage.getItem('cognia_activities');
    return saved ? JSON.parse(saved) : defaultActivities;
  });

  const [nextReminder, setNextReminder] = useState<ReminderItem>(() => {
    const saved = localStorage.getItem('cognia_next_reminder');
    return saved ? JSON.parse(saved) : defaultReminder;
  });

  const [caregiverNotes, setCaregiverNotes] = useState<CaregiverNote[]>(() => {
    const saved = localStorage.getItem('cognia_notes');
    return saved ? JSON.parse(saved) : defaultNotes;
  });

  const [routineSchedule, setRoutineSchedule] = useState<RoutineScheduleItem[]>(() => {
    const saved = localStorage.getItem('cognia_routines');
    return saved ? JSON.parse(saved) : defaultRoutines;
  });

  const [devices] = useState<DeviceTelemetry[]>(defaultDevices);

  const setLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  useEffect(() => {
    localStorage.setItem('cognia_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('cognia_next_reminder', JSON.stringify(nextReminder));
  }, [nextReminder]);

  useEffect(() => {
    localStorage.setItem('cognia_notes', JSON.stringify(caregiverNotes));
  }, [caregiverNotes]);

  useEffect(() => {
    localStorage.setItem('cognia_routines', JSON.stringify(routineSchedule));
  }, [routineSchedule]);

  const toggleActivity = (id: string) => {
    setActivities((prev) =>
      prev.map((act) => (act.id === id ? { ...act, completed: !act.completed } : act))
    );
  };

  const markReminderDone = () => {
    setNextReminder((prev) => ({ ...prev, completed: true }));
  };

  const addCaregiverNote = (content: string, moodTag: CaregiverNote['moodTag'] = 'Peaceful') => {
    const newNote: CaregiverNote = {
      id: `n-${Date.now()}`,
      author: 'Family Caregiver',
      role: 'Care Circle Member',
      timestamp: 'Just now',
      content,
      moodTag,
    };
    setCaregiverNotes((prev) => [newNote, ...prev]);
  };

  const toggleRoutineStatus = (id: string) => {
    setRoutineSchedule((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextStatus = r.status === 'completed' ? 'pending' : 'completed';
          return { ...r, status: nextStatus };
        }
        return r;
      })
    );
  };

  return (
    <CogniaContext.Provider
      value={{
        activities,
        toggleActivity,
        nextReminder,
        markReminderDone,
        caregiverNotes,
        addCaregiverNote,
        routineSchedule,
        toggleRoutineStatus,
        devices,
        language: i18n.language,
        setLanguage,
      }}
    >
      {children}
    </CogniaContext.Provider>
  );
};

export const useCognia = () => {
  const context = useContext(CogniaContext);
  if (!context) {
    throw new Error('useCognia must be used within a CogniaProvider');
  }
  return context;
};
