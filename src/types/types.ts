export interface StoredSteps{
  date: string,
  steps: number,
  step_goal: number
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  body_part: string;
  equipment: string;
  instructions: {en: string}
  instruction_steps: {en: string[];}
  muscle_group: string;
  secondary_muscles: string[];
  target: string;
  image: string;
  gif_url: string;
  media_id: string;
  created_at: string;
  attribution: string;
}

export interface StepInfo{
  stepsToday: number,
  stepGoal: number
}

export interface Workout {
  id: string;
  user_id: string;
  routine_id: string | null;
  name: string;
  started_at: string;
  finished_at: string;
  workout_sets?: WorkoutSet[];
}

export interface WorkoutSet {
  id?: string;
  workout_id: string;
  exercise_id: string;
  exercise_position: number;
  set_number: number;
  weight_kg: number;
  reps: number;
}

export interface Routine {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
  routine_exercises: RoutineExercise[];
}

export interface RoutineExercise {
  id: string;
  routine_id: string;
  exercise_id: string;
  position: number;
  routine_sets: RoutineSet[];
}

export interface RoutineSet {
  id: string;
  routine_exercise_id: string;
  set_number: number;
  weight_kg: number | null;
  reps: number | null;
}

export interface ActiveRoutine {
    name: string;
    exercises: ActiveRoutineExercise[];
}

export interface ActiveRoutineExercise {
    exercise_id: string;
    name: string;
    image: string;
    position: number;
    sets: ActiveRoutineSet[];
}

export interface ActiveRoutineSet{
    setNumber: number;
    weight: number | null;
    reps: number | null;
}

// Active Workout

export interface ActiveExercise {
  exercise_id: string;
  image: string,
  name: string;
  sets: ActiveSet[];
}

export interface ActiveWorkout {
  name: string;
  routine_id: string | null;
  started_at: Date;
  finished_at?: Date;
  exercises: ActiveExercise[];
}

export interface ActiveSet{
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;

}
