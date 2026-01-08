
export interface Exercise {
  name: string;
  muscle: string;
  sets: string;
}

export interface WorkoutDay {
  id: string;
  label: string;
  focus: string;
  exercises: Exercise[];
}

export interface TrainingLogEntry {
  dayId: string;
  date: string;
  results: {
    exerciseName: string;
    load: string;
    reps: string;
  }[];
}

export interface HistoryState {
  [dayId: string]: {
    lastLoad: { [exerciseName: string]: string };
  };
}
