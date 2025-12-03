import { useWorkoutStorage } from '@/hooks/useWorkoutStorage';
import { WORKOUT_PLAN } from '@/data/workoutPlan';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Circle, ChevronRight, Scale, Calendar } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const {
    state,
    getCurrentWeekLog,
    startNewWeek,
    toggleUnit,
  } = useWorkoutStorage();

  const currentWeekLog = getCurrentWeekLog();

  const allDaysCompleted = currentWeekLog?.days.every(d => d.completed) ?? false;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Progressive Overload</h1>
              <p className="text-sm text-muted-foreground">Week {state.currentWeek}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleUnit}
              className="gap-1"
            >
              <Scale className="w-4 h-4" />
              {state.unit.toUpperCase()}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Training Days */}
        <section>
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Training Days
          </h2>
          <div className="grid gap-3">
            {WORKOUT_PLAN.map((day) => {
              const dayLog = currentWeekLog?.days.find(d => d.dayId === day.id);
              const isCompleted = dayLog?.completed ?? false;
              const completedExercises = dayLog?.exercises.filter(e => e.completed).length ?? 0;
              
              return (
                <Card
                  key={day.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    isCompleted ? 'bg-primary/5 border-primary/30' : ''
                  }`}
                  onClick={() => navigate(`/workout/${day.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {isCompleted ? (
                          <CheckCircle className="w-6 h-6 text-primary" />
                        ) : (
                          <Circle className="w-6 h-6 text-muted-foreground" />
                        )}
                        <div>
                          <h3 className="font-semibold">{day.shortName}</h3>
                          <p className="text-sm text-muted-foreground">{day.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={isCompleted ? 'default' : 'secondary'}>
                          {completedExercises}/{day.exercises.length}
                        </Badge>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>


        {/* New Week Button */}
        {allDaysCompleted && (
          <Button
            className="w-full"
            size="lg"
            onClick={startNewWeek}
          >
            Start Week {state.currentWeek + 1}
          </Button>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
