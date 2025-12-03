import { useParams, useNavigate } from 'react-router-dom';
import { useWorkoutStorage } from '@/hooks/useWorkoutStorage';
import { WORKOUT_PLAN } from '@/data/workoutPlan';
import { ExerciseCard } from '@/components/workout/ExerciseCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, CheckCircle, Scale } from 'lucide-react';

const WorkoutDay = () => {
  const { dayId } = useParams<{ dayId: string }>();
  const navigate = useNavigate();
  
  const {
    state,
    getDayLog,
    getPreviousDayLog,
    updateExerciseLog,
    markDayComplete,
    setProgressionLevel,
    getProgressionLevel,
    toggleUnit,
    convertWeight,
  } = useWorkoutStorage();

  const workoutDay = WORKOUT_PLAN.find(d => d.id === dayId);
  const currentDayLog = getDayLog(dayId || '');
  const previousDayLog = getPreviousDayLog(dayId || '');

  if (!workoutDay || !currentDayLog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Workout not found</p>
      </div>
    );
  }

  const allExercisesCompleted = currentDayLog.exercises.every(e => e.completed);
  const canMarkComplete = allExercisesCompleted && !currentDayLog.completed;

  const handleMarkComplete = () => {
    if (canMarkComplete) {
      markDayComplete(dayId || '');
    }
  };

  // Group exercises by superset (exercises with A/B suffix are supersets)
  const groupedExercises: { order: string; exercises: typeof workoutDay.exercises; isSuperset: boolean }[] = [];
  let currentGroup: typeof workoutDay.exercises = [];
  let currentPrefix = '';

  workoutDay.exercises.forEach((exercise, index) => {
    const hasLetter = /[AB]$/.test(exercise.order);
    const prefix = exercise.order.replace(/[AB]$/, '');
    
    if (prefix !== currentPrefix && currentGroup.length > 0) {
      const wasSuperset = currentGroup.length > 1 || /[AB]$/.test(currentGroup[0].order);
      groupedExercises.push({ order: currentPrefix, exercises: currentGroup, isSuperset: wasSuperset });
      currentGroup = [];
    }
    
    currentGroup.push(exercise);
    currentPrefix = prefix;

    if (index === workoutDay.exercises.length - 1) {
      const isSuperset = currentGroup.length > 1 || hasLetter;
      groupedExercises.push({ order: currentPrefix, exercises: currentGroup, isSuperset });
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">{workoutDay.shortName}</h1>
                <p className="text-xs text-muted-foreground">{workoutDay.name}</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={toggleUnit} className="gap-1">
              <Scale className="w-4 h-4" />
              {state.unit.toUpperCase()}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Exercises */}
        <section className="space-y-4">
          {groupedExercises.map((group) => (
            <div 
              key={group.order} 
              className={`space-y-2 ${group.isSuperset ? 'bg-muted/30 p-3 rounded-lg border border-dashed border-muted-foreground/30' : ''}`}
            >
              {group.isSuperset && (
                <p className="text-xs font-semibold text-primary px-1 mb-2">
                  🔄 Superset {group.order}
                </p>
              )}
              {group.exercises.map((exercise) => {
                const currentLog = currentDayLog.exercises.find(e => e.exerciseId === exercise.id);
                const previousLog = previousDayLog?.exercises.find(e => e.exerciseId === exercise.id);
                
                if (!currentLog) return null;

                return (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    currentLog={currentLog}
                    previousLog={previousLog}
                    unit={state.unit}
                    progressionLevel={getProgressionLevel(exercise.id)}
                    onUpdate={(updates) => updateExerciseLog(dayId || '', exercise.id, updates)}
                    onProgressionChange={(level) => setProgressionLevel(exercise.id, level)}
                    convertWeight={convertWeight}
                  />
                );
              })}
            </div>
          ))}
        </section>

        {/* Complete Day Button */}
        {!currentDayLog.completed && (
          <Button
            className="w-full"
            size="lg"
            disabled={!canMarkComplete}
            onClick={handleMarkComplete}
          >
            {allExercisesCompleted ? (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Complete {workoutDay.shortName}
              </>
            ) : (
              `Complete all exercises first`
            )}
          </Button>
        )}

        {currentDayLog.completed && (
          <Card className="bg-primary/10 border-primary/30">
            <CardContent className="py-4">
              <div className="flex items-center gap-2 text-primary">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Day Completed!</span>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default WorkoutDay;
