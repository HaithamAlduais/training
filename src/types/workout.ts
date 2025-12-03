export type MuscleGroup = 
  | 'upper_back' | 'lats' | 'rear_delts'
  | 'chest_upper' | 'chest_mid'
  | 'front_delts' | 'side_delts'
  | 'biceps' | 'triceps' | 'forearms'
  | 'quads' | 'hamstrings' | 'glutes' | 'calves'
  | 'abs' | 'obliques'
  | 'traps';

export type MuscleCategory = 'back' | 'chest' | 'shoulders' | 'arms' | 'legs' | 'core';

export const MUSCLE_CATEGORIES: Record<MuscleCategory, MuscleGroup[]> = {
  back: ['upper_back', 'lats', 'rear_delts', 'traps'],
  chest: ['chest_upper', 'chest_mid'],
  shoulders: ['front_delts', 'side_delts', 'rear_delts'],
  arms: ['biceps', 'triceps', 'forearms'],
  legs: ['quads', 'hamstrings', 'glutes', 'calves'],
  core: ['abs', 'obliques'],
};

export const MUSCLE_DISPLAY_NAMES: Record<MuscleGroup, string> = {
  upper_back: 'Upper Back',
  lats: 'Lats',
  rear_delts: 'Rear Delts',
  chest_upper: 'Upper Chest',
  chest_mid: 'Mid Chest',
  front_delts: 'Front Delts',
  side_delts: 'Side Delts',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms',
  quads: 'Quads',
  hamstrings: 'Hamstrings',
  glutes: 'Glutes',
  calves: 'Calves',
  abs: 'Abs',
  obliques: 'Obliques',
  traps: 'Traps',
};

export interface ProgressionLevel {
  level: number;
  name: string;
  description: string;
  goal: string;
}

export interface Exercise {
  id: string;
  name: string;
  order: string;
  sets: number;
  repMin: number;
  repMax: number;
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  isProgression: boolean;
  progressionLevels?: ProgressionLevel[];
  notes?: string;
}

export interface WorkoutDay {
  id: string;
  name: string;
  shortName: string;
  exercises: Exercise[];
}

export interface ExerciseLog {
  exerciseId: string;
  weight: number;
  reps: number;
  completed: boolean;
  progressionLevel?: number;
}

export interface DayLog {
  dayId: string;
  date: string;
  exercises: ExerciseLog[];
  completed: boolean;
}

export interface WeekLog {
  weekNumber: number;
  startDate: string;
  days: DayLog[];
  photo?: string;
}

export interface WorkoutState {
  currentWeek: number;
  weeks: WeekLog[];
  progressionLevels: Record<string, number>;
  unit: 'kg' | 'lbs';
}
