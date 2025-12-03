import { useState, useEffect } from 'react';
import { Exercise, ExerciseLog, MUSCLE_DISPLAY_NAMES } from '@/types/workout';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertTriangle, TrendingUp } from 'lucide-react';

interface ExerciseCardProps {
  exercise: Exercise;
  currentLog: ExerciseLog;
  previousLog?: ExerciseLog;
  unit: 'kg' | 'lbs';
  progressionLevel: number;
  onUpdate: (updates: Partial<ExerciseLog>) => void;
  onProgressionChange: (level: number) => void;
  convertWeight: (weight: number, toUnit: 'kg' | 'lbs') => number;
}

export const ExerciseCard = ({
  exercise,
  currentLog,
  previousLog,
  unit,
  progressionLevel,
  onUpdate,
  onProgressionChange,
}: ExerciseCardProps) => {
  const [localWeight, setLocalWeight] = useState(currentLog.weight.toString());
  const [localReps, setLocalReps] = useState(currentLog.reps.toString());

  useEffect(() => {
    setLocalWeight(currentLog.weight.toString());
    setLocalReps(currentLog.reps.toString());
  }, [currentLog.weight, currentLog.reps]);

  const currentLevel = exercise.progressionLevels?.find(l => l.level === progressionLevel);

  const checkCanComplete = (): { canComplete: boolean; reason?: string } => {
    const weight = parseFloat(localWeight) || 0;
    const reps = parseInt(localReps) || 0;

    if (weight === 0 || reps === 0) {
      return { canComplete: false, reason: 'Enter weight and reps' };
    }

    if (!previousLog || previousLog.weight === 0) {
      return { canComplete: true };
    }

    const prevWeight = previousLog.weight;
    const prevReps = previousLog.reps;
    const wasAtMaxReps = prevReps >= exercise.repMax;

    if (wasAtMaxReps) {
      if (weight <= prevWeight) {
        return { canComplete: false, reason: `Need more weight (was ${prevWeight}${unit})` };
      }
    } else {
      if (weight === prevWeight && reps <= prevReps) {
        return { canComplete: false, reason: `Need +1 rep (was ${prevReps})` };
      }
      if (weight < prevWeight) {
        return { canComplete: false, reason: `Weight down (was ${prevWeight}${unit})` };
      }
    }

    return { canComplete: true };
  };

  const { canComplete, reason } = checkCanComplete();

  const handleWeightChange = (value: string) => {
    setLocalWeight(value);
    const numValue = parseFloat(value) || 0;
    onUpdate({ weight: numValue });
  };

  const handleRepsChange = (value: string) => {
    setLocalReps(value);
    const numValue = parseInt(value) || 0;
    onUpdate({ reps: numValue });
  };

  const handleCompleteToggle = (checked: boolean) => {
    if (checked && !canComplete) return;
    onUpdate({ completed: checked });
  };

  return (
    <Card className={`transition-all ${currentLog.completed ? 'bg-primary/10 border-primary/30' : ''}`}>
      <CardContent className="p-3">
        {/* Header row */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold text-muted-foreground">{exercise.order}</span>
          <h3 className="font-semibold text-sm flex-1">{exercise.name}</h3>
          {exercise.isProgression && (
            <Badge variant="outline" className="text-[10px] bg-amber-500/10 text-amber-600 border-amber-500/30 px-1.5 py-0.5">
              <AlertTriangle className="w-3 h-3 mr-0.5" />
              Prog
            </Badge>
          )}
        </div>

        {/* Sets x Reps + Last week */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          {currentLevel ? (
            <span>{currentLevel.goal}</span>
          ) : (
            <span>{exercise.sets} × {exercise.repMin}-{exercise.repMax} reps</span>
          )}
          {previousLog && previousLog.weight > 0 && (
            <span className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              Last: {previousLog.weight}{unit} × {previousLog.reps}
            </span>
          )}
        </div>

        {/* Progression selector */}
        {exercise.isProgression && exercise.progressionLevels && (
          <div className="mb-2">
            <Select
              value={progressionLevel.toString()}
              onValueChange={(v) => onProgressionChange(parseInt(v))}
            >
              <SelectTrigger className="w-full h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                {exercise.progressionLevels.map((level) => (
                  <SelectItem key={level.level} value={level.level.toString()}>
                    Lv{level.level}: {level.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Muscle badges */}
        <div className="flex flex-wrap gap-1 mb-2">
          {exercise.primaryMuscles.map((muscle) => (
            <Badge key={muscle} variant="default" className="text-[10px] px-1.5 py-0">
              {MUSCLE_DISPLAY_NAMES[muscle]}
            </Badge>
          ))}
          {exercise.secondaryMuscles.map((muscle) => (
            <Badge key={muscle} variant="secondary" className="text-[10px] px-1.5 py-0">
              {MUSCLE_DISPLAY_NAMES[muscle]}
            </Badge>
          ))}
        </div>

        {exercise.notes && (
          <p className="text-[10px] text-muted-foreground italic mb-2">{exercise.notes}</p>
        )}

        {/* Input row - weight, reps, checkbox */}
        <div className="flex items-center gap-2 pt-2 border-t">
          <div className="flex-1 flex items-center gap-2">
            <div className="flex-1">
              <label className="text-[10px] text-muted-foreground block mb-0.5">Weight ({unit})</label>
              <Input
                type="number"
                inputMode="decimal"
                lang="en"
                value={localWeight}
                onChange={(e) => handleWeightChange(e.target.value)}
                className="h-9 text-center text-sm [&::-webkit-inner-spin-button]:appearance-none"
                placeholder="0"
                step="0.5"
              />
            </div>
            <div className="flex-1">
              <label className="text-[10px] text-muted-foreground block mb-0.5">Reps</label>
              <Input
                type="number"
                inputMode="numeric"
                lang="en"
                value={localReps}
                onChange={(e) => handleRepsChange(e.target.value)}
                className="h-9 text-center text-sm [&::-webkit-inner-spin-button]:appearance-none"
                placeholder="0"
              />
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-1">
            <Checkbox
              checked={currentLog.completed}
              onCheckedChange={handleCompleteToggle}
              disabled={!canComplete && !currentLog.completed}
              className="h-7 w-7"
            />
            {!currentLog.completed && reason && (
              <span className="text-[9px] text-destructive text-center max-w-[70px] leading-tight">
                {reason}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
