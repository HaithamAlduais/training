# Workout Tracker

A mobile-optimized progressive overload workout tracking application built with React, TypeScript, and Tailwind CSS.

## Features

### Core Workout Tracking
- **Pre-loaded 4-Day Split**: Upper A, Lower A, Upper B, Lower B
- **Last Set Recording**: Track only the final set (weight + reps) for simplicity
- **Unit Conversion**: Instant toggle between kg and lbs
- **Local Storage**: All data persists in browser localStorage

### Progressive Overload System

The app enforces progressive overload - the most important feature for muscle growth:

```mermaid
flowchart TD
    A[Start Exercise] --> B{Previous workout<br/>at max reps?}
    B -->|No| C[Must add at least<br/>+1 rep to complete]
    B -->|Yes| D[Must increase<br/>weight to complete]
    C --> E{Validation<br/>passed?}
    D --> E
    E -->|Yes| F[✓ Can mark complete]
    E -->|No| G[✗ Cannot complete]
```

### Progression Exercises

Certain exercises (Pull-ups, L-Sit, Hanging Leg Raises, Dips, Dragon Flags) have progression levels:

```mermaid
flowchart LR
    L1[Level 1<br/>Beginner] --> L2[Level 2<br/>Intermediate] --> L3[Level 3<br/>Advanced]
    
    subgraph Example: Pull-ups
        A[Assisted Pull-ups] --> B[Regular Pull-ups] --> C[Weighted Pull-ups]
    end
```

### Weekly Structure

```mermaid
flowchart TD
    subgraph Week
        D1[Upper A<br/>Vertical + Static Core]
        D2[Lower A<br/>Squat + Compression Core]
        D3[Upper B<br/>Horizontal + Lever Core]
        D4[Lower B<br/>Hinge + Hypertrophy Core]
    end
    
    D1 --> D2 --> D3 --> D4
    D4 -->|All Complete| NW[Start New Week]
    NW -->|Carry over data| D1
```

### Muscle Volume Tracking

Each exercise tags primary and secondary muscles for volume calculation:

```mermaid
graph TD
    subgraph Muscle Groups
        Back[Back]
        Chest[Chest]
        Shoulders[Shoulders]
        Arms[Arms]
        Legs[Legs]
        Core[Core]
    end
    
    subgraph Back Breakdown
        Back --> UB[Upper Back]
        Back --> Lats[Lats]
        Back --> RD1[Rear Delts]
    end
    
    subgraph Chest Breakdown
        Chest --> UC[Upper Chest]
        Chest --> MC[Mid Chest]
    end
    
    subgraph Shoulders Breakdown
        Shoulders --> FD[Front Delts]
        Shoulders --> SD[Side Delts]
        Shoulders --> RD2[Rear Delts]
    end
    
    subgraph Arms Breakdown
        Arms --> Bi[Biceps]
        Arms --> Tri[Triceps]
        Arms --> FA[Forearms]
    end
    
    subgraph Legs Breakdown
        Legs --> Q[Quads]
        Legs --> H[Hamstrings]
        Legs --> G[Glutes]
        Legs --> C[Calves]
    end
    
    subgraph Core Breakdown
        Core --> Abs[Abs]
        Core --> Ob[Obliques]
    end
```

### Superset Organization

Exercises are grouped into supersets (1A/1B, 2A/2B) for efficient training:

```mermaid
flowchart LR
    subgraph Superset 1
        E1A[Exercise 1A] <--> E1B[Exercise 1B]
    end
    
    subgraph Superset 2
        E2A[Exercise 2A] <--> E2B[Exercise 2B]
    end
    
    subgraph Standalone
        E3[Exercise 3]
    end
    
    Superset 1 --> Superset 2 --> Standalone
```

## Application Flow

```mermaid
flowchart TD
    Start[Open App] --> Dashboard[Dashboard]
    Dashboard --> SelectDay[Select Workout Day]
    SelectDay --> WorkoutView[Workout View]
    
    WorkoutView --> LogExercise[Log Weight & Reps]
    LogExercise --> Validate{Progressive<br/>Overload Met?}
    Validate -->|Yes| Complete[Mark Complete]
    Validate -->|No| LogExercise
    
    Complete --> AllDone{All Exercises<br/>Done?}
    AllDone -->|No| LogExercise
    AllDone -->|Yes| CompleteDay[Complete Day]
    
    CompleteDay --> Dashboard
    Dashboard --> WeekDone{Week Complete?}
    WeekDone -->|Yes| NewWeek[Start New Week]
    WeekDone -->|No| SelectDay
    NewWeek --> Dashboard
```

## Data Model

```mermaid
erDiagram
    WorkoutState ||--o{ WeekLog : contains
    WorkoutState {
        number currentWeek
        string unit
        map progressionLevels
    }
    
    WeekLog ||--o{ DayLog : contains
    WeekLog {
        number weekNumber
        string startDate
        string photo
    }
    
    DayLog ||--o{ ExerciseLog : contains
    DayLog {
        string dayId
        string date
        boolean completed
    }
    
    ExerciseLog {
        string exerciseId
        number weight
        number reps
        boolean completed
        number progressionLevel
    }
    
    Exercise ||--o{ ProgressionLevel : has
    Exercise {
        string id
        string name
        string order
        number sets
        number repMin
        number repMax
        array primaryMuscles
        array secondaryMuscles
        boolean isProgression
    }
```

## Tech Stack

- **Vite** - Build tool
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **React Router** - Navigation
- **localStorage** - Data persistence

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Mobile Optimized

The app is designed for phone screens with:
- Stacked vertical layouts
- Full-width touch-friendly inputs
- Clear superset visual groupings
- Responsive card components
