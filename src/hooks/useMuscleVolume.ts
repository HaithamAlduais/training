import { useMemo } from 'react';
import { MuscleGroup, MUSCLE_DISPLAY_NAMES } from '@/types/workout';
import { WORKOUT_PLAN } from '@/data/workoutPlan';
import { WeekLog } from '@/types/workout';

export interface MuscleVolumeData {
  muscle: MuscleGroup;
  displayName: string;
  primarySets: number;
  secondarySets: number;
  totalSets: number;
}

export const useMuscleVolume = (weekLog: WeekLog | undefined) => {
  const volumeData = useMemo(() => {
    const muscleVolume: Record<MuscleGroup, { primary: number; secondary: number }> = {
      upper_back: { primary: 0, secondary: 0 },
      lats: { primary: 0, secondary: 0 },
      rear_delts: { primary: 0, secondary: 0 },
      chest_upper: { primary: 0, secondary: 0 },
      chest_mid: { primary: 0, secondary: 0 },
      front_delts: { primary: 0, secondary: 0 },
      side_delts: { primary: 0, secondary: 0 },
      biceps: { primary: 0, secondary: 0 },
      triceps: { primary: 0, secondary: 0 },
      forearms: { primary: 0, secondary: 0 },
      quads: { primary: 0, secondary: 0 },
      hamstrings: { primary: 0, secondary: 0 },
      glutes: { primary: 0, secondary: 0 },
      calves: { primary: 0, secondary: 0 },
      abs: { primary: 0, secondary: 0 },
      obliques: { primary: 0, secondary: 0 },
      traps: { primary: 0, secondary: 0 },
    };

    if (!weekLog) return [];

    weekLog.days.forEach(dayLog => {
      if (!dayLog.completed) return;
      
      const workoutDay = WORKOUT_PLAN.find(d => d.id === dayLog.dayId);
      if (!workoutDay) return;

      dayLog.exercises.forEach(exLog => {
        if (!exLog.completed) return;

        const exercise = workoutDay.exercises.find(e => e.id === exLog.exerciseId);
        if (!exercise) return;

        exercise.primaryMuscles.forEach(muscle => {
          muscleVolume[muscle].primary += exercise.sets;
        });

        exercise.secondaryMuscles.forEach(muscle => {
          muscleVolume[muscle].secondary += exercise.sets;
        });
      });
    });

    return Object.entries(muscleVolume)
      .map(([muscle, volume]) => ({
        muscle: muscle as MuscleGroup,
        displayName: MUSCLE_DISPLAY_NAMES[muscle as MuscleGroup],
        primarySets: volume.primary,
        secondarySets: volume.secondary,
        totalSets: volume.primary + volume.secondary,
      }))
      .filter(v => v.totalSets > 0)
      .sort((a, b) => b.totalSets - a.totalSets);
  }, [weekLog]);

  const getDayVolume = useMemo(() => {
    return (dayId: string) => {
      const dayMuscles: Record<MuscleGroup, { primary: number; secondary: number }> = {
        upper_back: { primary: 0, secondary: 0 },
        lats: { primary: 0, secondary: 0 },
        rear_delts: { primary: 0, secondary: 0 },
        chest_upper: { primary: 0, secondary: 0 },
        chest_mid: { primary: 0, secondary: 0 },
        front_delts: { primary: 0, secondary: 0 },
        side_delts: { primary: 0, secondary: 0 },
        biceps: { primary: 0, secondary: 0 },
        triceps: { primary: 0, secondary: 0 },
        forearms: { primary: 0, secondary: 0 },
        quads: { primary: 0, secondary: 0 },
        hamstrings: { primary: 0, secondary: 0 },
        glutes: { primary: 0, secondary: 0 },
        calves: { primary: 0, secondary: 0 },
        abs: { primary: 0, secondary: 0 },
        obliques: { primary: 0, secondary: 0 },
        traps: { primary: 0, secondary: 0 },
      };

      const workoutDay = WORKOUT_PLAN.find(d => d.id === dayId);
      if (!workoutDay) return [];

      workoutDay.exercises.forEach(exercise => {
        exercise.primaryMuscles.forEach(muscle => {
          dayMuscles[muscle].primary += exercise.sets;
        });
        exercise.secondaryMuscles.forEach(muscle => {
          dayMuscles[muscle].secondary += exercise.sets;
        });
      });

      return Object.entries(dayMuscles)
        .map(([muscle, volume]) => ({
          muscle: muscle as MuscleGroup,
          displayName: MUSCLE_DISPLAY_NAMES[muscle as MuscleGroup],
          primarySets: volume.primary,
          secondarySets: volume.secondary,
          totalSets: volume.primary + volume.secondary,
        }))
        .filter(v => v.totalSets > 0)
        .sort((a, b) => b.totalSets - a.totalSets);
    };
  }, []);

  const getTrainedMuscles = useMemo(() => {
    const trained = new Set<MuscleGroup>();
    
    if (!weekLog) return trained;

    weekLog.days.forEach(dayLog => {
      if (!dayLog.completed) return;
      
      const workoutDay = WORKOUT_PLAN.find(d => d.id === dayLog.dayId);
      if (!workoutDay) return;

      dayLog.exercises.forEach(exLog => {
        if (!exLog.completed) return;

        const exercise = workoutDay.exercises.find(e => e.id === exLog.exerciseId);
        if (!exercise) return;

        exercise.primaryMuscles.forEach(m => trained.add(m));
        exercise.secondaryMuscles.forEach(m => trained.add(m));
      });
    });

    return trained;
  }, [weekLog]);

  return { volumeData, getDayVolume, getTrainedMuscles };
};
