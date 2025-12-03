import { MuscleGroup } from '@/types/workout';

interface BodySilhouetteProps {
  trainedMuscles: Set<MuscleGroup>;
  size?: 'sm' | 'md' | 'lg';
}

const MUSCLE_COLORS = {
  trained: '#22c55e',
  partial: '#eab308',
  untrained: '#374151',
};

export const BodySilhouette = ({ trainedMuscles, size = 'md' }: BodySilhouetteProps) => {
  const dimensions = {
    sm: { width: 120, height: 200 },
    md: { width: 180, height: 300 },
    lg: { width: 240, height: 400 },
  };

  const { width, height } = dimensions[size];

  const getMuscleColor = (muscles: MuscleGroup[]): string => {
    const trainedCount = muscles.filter(m => trainedMuscles.has(m)).length;
    if (trainedCount === muscles.length) return MUSCLE_COLORS.trained;
    if (trainedCount > 0) return MUSCLE_COLORS.partial;
    return MUSCLE_COLORS.untrained;
  };

  // Simplified body paths
  const headColor = MUSCLE_COLORS.untrained;
  const chestColor = getMuscleColor(['chest_upper', 'chest_mid']);
  const shoulderColor = getMuscleColor(['front_delts', 'side_delts', 'rear_delts']);
  const bicepColor = getMuscleColor(['biceps']);
  const tricepColor = getMuscleColor(['triceps']);
  const forearmColor = getMuscleColor(['forearms']);
  const absColor = getMuscleColor(['abs', 'obliques']);
  const backColor = getMuscleColor(['upper_back', 'lats']);
  const trapsColor = getMuscleColor(['traps']);
  const quadColor = getMuscleColor(['quads']);
  const hamstringColor = getMuscleColor(['hamstrings']);
  const gluteColor = getMuscleColor(['glutes']);
  const calfColor = getMuscleColor(['calves']);

  return (
    <div className="flex gap-4 justify-center">
      {/* Front View */}
      <svg viewBox="0 0 100 180" width={width} height={height} className="drop-shadow-lg">
        {/* Head */}
        <ellipse cx="50" cy="15" rx="12" ry="14" fill={headColor} />
        
        {/* Neck / Traps */}
        <rect x="43" y="28" width="14" height="8" fill={trapsColor} />
        
        {/* Shoulders */}
        <ellipse cx="28" cy="42" rx="10" ry="6" fill={shoulderColor} />
        <ellipse cx="72" cy="42" rx="10" ry="6" fill={shoulderColor} />
        
        {/* Chest */}
        <path d="M32 38 Q50 35 68 38 L68 55 Q50 60 32 55 Z" fill={chestColor} />
        
        {/* Abs */}
        <rect x="38" y="56" width="24" height="30" rx="3" fill={absColor} />
        
        {/* Biceps */}
        <ellipse cx="24" cy="55" rx="6" ry="12" fill={bicepColor} />
        <ellipse cx="76" cy="55" rx="6" ry="12" fill={bicepColor} />
        
        {/* Forearms */}
        <ellipse cx="20" cy="78" rx="5" ry="14" fill={forearmColor} />
        <ellipse cx="80" cy="78" rx="5" ry="14" fill={forearmColor} />
        
        {/* Quads */}
        <ellipse cx="40" cy="105" rx="10" ry="20" fill={quadColor} />
        <ellipse cx="60" cy="105" rx="10" ry="20" fill={quadColor} />
        
        {/* Calves */}
        <ellipse cx="38" cy="148" rx="7" ry="18" fill={calfColor} />
        <ellipse cx="62" cy="148" rx="7" ry="18" fill={calfColor} />

        <text x="50" y="178" textAnchor="middle" fontSize="8" fill="currentColor" className="font-medium">
          Front
        </text>
      </svg>

      {/* Back View */}
      <svg viewBox="0 0 100 180" width={width} height={height} className="drop-shadow-lg">
        {/* Head */}
        <ellipse cx="50" cy="15" rx="12" ry="14" fill={headColor} />
        
        {/* Traps */}
        <path d="M38 28 L50 22 L62 28 L62 38 L50 42 L38 38 Z" fill={trapsColor} />
        
        {/* Rear Delts */}
        <ellipse cx="28" cy="42" rx="10" ry="6" fill={getMuscleColor(['rear_delts'])} />
        <ellipse cx="72" cy="42" rx="10" ry="6" fill={getMuscleColor(['rear_delts'])} />
        
        {/* Upper Back / Lats */}
        <path d="M32 38 Q50 35 68 38 L72 65 Q50 70 28 65 Z" fill={backColor} />
        
        {/* Lower Back */}
        <rect x="38" y="66" width="24" height="20" rx="3" fill={backColor} />
        
        {/* Triceps */}
        <ellipse cx="22" cy="55" rx="6" ry="12" fill={tricepColor} />
        <ellipse cx="78" cy="55" rx="6" ry="12" fill={tricepColor} />
        
        {/* Forearms */}
        <ellipse cx="18" cy="78" rx="5" ry="14" fill={forearmColor} />
        <ellipse cx="82" cy="78" rx="5" ry="14" fill={forearmColor} />
        
        {/* Glutes */}
        <ellipse cx="42" cy="92" rx="10" ry="8" fill={gluteColor} />
        <ellipse cx="58" cy="92" rx="10" ry="8" fill={gluteColor} />
        
        {/* Hamstrings */}
        <ellipse cx="40" cy="115" rx="9" ry="18" fill={hamstringColor} />
        <ellipse cx="60" cy="115" rx="9" ry="18" fill={hamstringColor} />
        
        {/* Calves */}
        <ellipse cx="38" cy="150" rx="7" ry="16" fill={calfColor} />
        <ellipse cx="62" cy="150" rx="7" ry="16" fill={calfColor} />

        <text x="50" y="178" textAnchor="middle" fontSize="8" fill="currentColor" className="font-medium">
          Back
        </text>
      </svg>
    </div>
  );
};
