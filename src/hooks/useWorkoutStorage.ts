import { useState, useEffect, useCallback } from 'react';
import { WorkoutState, WeekLog, DayLog, ExerciseLog } from '@/types/workout';
import { WORKOUT_PLAN } from '@/data/workoutPlan';

const STORAGE_KEY = 'workout-tracker-state';

const getStartOfWeek = (date: Date): string => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d.toISOString().split('T')[0];
};

const createEmptyWeek = (weekNumber: number): WeekLog => ({
  weekNumber,
  startDate: getStartOfWeek(new Date()),
  days: WORKOUT_PLAN.map(day => ({
    dayId: day.id,
    date: '',
    exercises: day.exercises.map(ex => ({
      exerciseId: ex.id,
      weight: 0,
      reps: 0,
      completed: false,
      progressionLevel: ex.isProgression ? 1 : undefined,
    })),
    completed: false,
  })),
});

const getInitialState = (): WorkoutState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load workout state:', e);
  }
  
  return {
    currentWeek: 1,
    weeks: [createEmptyWeek(1)],
    progressionLevels: {},
    unit: 'kg',
  };
};

export const useWorkoutStorage = () => {
  const [state, setState] = useState<WorkoutState>(getInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const getCurrentWeekLog = useCallback((): WeekLog | undefined => {
    return state.weeks.find(w => w.weekNumber === state.currentWeek);
  }, [state]);

  const getPreviousWeekLog = useCallback((): WeekLog | undefined => {
    return state.weeks.find(w => w.weekNumber === state.currentWeek - 1);
  }, [state]);

  const getDayLog = useCallback((dayId: string): DayLog | undefined => {
    const week = getCurrentWeekLog();
    return week?.days.find(d => d.dayId === dayId);
  }, [getCurrentWeekLog]);

  const getPreviousDayLog = useCallback((dayId: string): DayLog | undefined => {
    const week = getPreviousWeekLog();
    return week?.days.find(d => d.dayId === dayId);
  }, [getPreviousWeekLog]);

  const updateExerciseLog = useCallback((dayId: string, exerciseId: string, updates: Partial<ExerciseLog>) => {
    setState(prev => ({
      ...prev,
      weeks: prev.weeks.map(week => 
        week.weekNumber === prev.currentWeek
          ? {
              ...week,
              days: week.days.map(day =>
                day.dayId === dayId
                  ? {
                      ...day,
                      date: day.date || new Date().toISOString().split('T')[0],
                      exercises: day.exercises.map(ex =>
                        ex.exerciseId === exerciseId
                          ? { ...ex, ...updates }
                          : ex
                      ),
                    }
                  : day
              ),
            }
          : week
      ),
    }));
  }, []);

  const markDayComplete = useCallback((dayId: string) => {
    setState(prev => ({
      ...prev,
      weeks: prev.weeks.map(week =>
        week.weekNumber === prev.currentWeek
          ? {
              ...week,
              days: week.days.map(day =>
                day.dayId === dayId
                  ? { ...day, completed: true, date: new Date().toISOString().split('T')[0] }
                  : day
              ),
            }
          : week
      ),
    }));
  }, []);

  const setProgressionLevel = useCallback((exerciseId: string, level: number) => {
    setState(prev => ({
      ...prev,
      progressionLevels: {
        ...prev.progressionLevels,
        [exerciseId]: level,
      },
    }));
  }, []);

  const getProgressionLevel = useCallback((exerciseId: string): number => {
    return state.progressionLevels[exerciseId] || 1;
  }, [state.progressionLevels]);


  const startNewWeek = useCallback(() => {
    setState(prev => {
      const newWeekNumber = prev.currentWeek + 1;
      const existingWeek = prev.weeks.find(w => w.weekNumber === newWeekNumber);
      
      if (existingWeek) {
        return { ...prev, currentWeek: newWeekNumber };
      }

      // Carry over exercise data from current week as starting point
      const currentWeek = prev.weeks.find(w => w.weekNumber === prev.currentWeek);
      const newWeek = createEmptyWeek(newWeekNumber);
      
      if (currentWeek) {
        newWeek.days = newWeek.days.map(day => {
          const prevDay = currentWeek.days.find(d => d.dayId === day.dayId);
          if (prevDay) {
            return {
              ...day,
              exercises: day.exercises.map(ex => {
                const prevEx = prevDay.exercises.find(e => e.exerciseId === ex.exerciseId);
                return prevEx ? { ...ex, weight: prevEx.weight, reps: 0, completed: false } : ex;
              }),
            };
          }
          return day;
        });
      }

      return {
        ...prev,
        currentWeek: newWeekNumber,
        weeks: [...prev.weeks, newWeek],
      };
    });
  }, []);

  const goToWeek = useCallback((weekNumber: number) => {
    setState(prev => ({
      ...prev,
      currentWeek: weekNumber,
    }));
  }, []);

  const toggleUnit = useCallback(() => {
    setState(prev => ({
      ...prev,
      unit: prev.unit === 'kg' ? 'lbs' : 'kg',
    }));
  }, []);

  const convertWeight = useCallback((weight: number, toUnit: 'kg' | 'lbs'): number => {
    if (toUnit === 'lbs') {
      return Math.round(weight * 2.20462 * 10) / 10;
    }
    return Math.round(weight / 2.20462 * 10) / 10;
  }, []);

  return {
    state,
    getCurrentWeekLog,
    getPreviousWeekLog,
    getDayLog,
    getPreviousDayLog,
    updateExerciseLog,
    markDayComplete,
    setProgressionLevel,
    getProgressionLevel,
    startNewWeek,
    goToWeek,
    toggleUnit,
    convertWeight,
  };
};
