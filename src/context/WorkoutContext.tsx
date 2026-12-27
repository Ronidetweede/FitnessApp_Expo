import { act, createContext, ReactNode, useContext, useState } from "react";
import type { ActiveExercise, ActiveSet, ActiveWorkout, Exercise, Routine, Workout, WorkoutSet } from "../types/types";
import exercisesData  from "@/Data/exercises.json";
import { supabase } from "@/lib/supabase";
import { DataContext } from "./DataContext";
import { router } from "expo-router";
import { Alert } from "react-native";

interface IWorkoutContext {
  activeWorkout: ActiveWorkout | null;
  startEmptyWorkout: () => void;
  addExercise: (exercise: Exercise) => void;
  addSetToExercise: (set: ActiveSet, exerciseId: string) => void;
  deleteSet: (setNumber : number, exerciseId: string) => void;
  deleteExercise: (exerciseId: string) => void;
  updateReps: (setNumber : number, exerciseId: string, reps: number) => void;
  updateWeight: (setNumber : number, exerciseId: string, weight: number) => void;
  updateName: (name : string) => void;
  cancelWorkout : () => void;
  finishWorkout: () => void;
  getExerciseById: (id: string) => Exercise | undefined;
  startRoutine: (routine: Routine) => void;
}

export const WorkoutContext = createContext<IWorkoutContext>({
  activeWorkout: null,
  startEmptyWorkout: () => {},
  addExercise: () => {},
  addSetToExercise: () => {},
  deleteSet: () => {},
  deleteExercise: () => {},
  updateReps: () => {},
  updateWeight: () => {},
  updateName: () => {},
  cancelWorkout: () => {},
  finishWorkout: () => {},
  getExerciseById: () => undefined,
  startRoutine: () => {},
});

const WorkoutProvider = ({ children }: { children: ReactNode }) => {
  
  const [activeWorkout, setActiveWorkout] = useState<ActiveWorkout | null>(null);

  const {reload} = useContext(DataContext);

  const exercises = exercisesData as Exercise[];

  // Promise kan ook maar onnodig??? Omdat het al lokaal is opgeslagen
  const getExerciseById = (id: string): Exercise | undefined => {

    return exercises.find((exercise) => exercise.id === id );
    
  } 

  const startEmptyWorkout = () => {
  if (activeWorkout !== null) return;

  const newWorkout: ActiveWorkout = {
    name: "",
    routine_id: null,
    started_at: new Date(),
    exercises: [],
  };

  setActiveWorkout(newWorkout);

};

  const startRoutine = (routine : Routine) => {

    if (activeWorkout) return;

    const exercises: ActiveExercise[] = [];

    routine.routine_exercises.forEach((routineExercise) => {
      
      const exercise : Exercise | undefined = getExerciseById(routineExercise.exercise_id);

      if (exercise) {

        exercises.push({
          name: exercise.name,
          exercise_id: exercise.id,
          image: exercise.image,
          sets: routineExercise.routine_sets.map((set) => ({
            setNumber: set.set_number,
            weight: set.weight_kg ?? 0,
            reps: set.reps ?? 0,
            completed: false
          }))
        })
      }
    })

    setActiveWorkout({
      name: routine.name,
      routine_id: routine.id,
      started_at: new Date(),
      exercises: exercises,
    })
    
  };

  const finishWorkout = async() => {

    if(!activeWorkout) return;

    const invalidReps = activeWorkout.exercises.some((exercise) => 
      exercise.sets.some((set) => set.reps <= 0)
    )

    if(invalidReps){
      Alert.alert("Foute workout, elke set moet minstens 1 rep hebben");
      return;
    }

    const {data, error} = await supabase
    .from("workouts")
    .insert({
      name: activeWorkout?.name,
      routine_id: activeWorkout?.routine_id,
      started_at: activeWorkout?.started_at,
      finished_at: new Date().toISOString(),
    }).select().single();

    const workoutSets : WorkoutSet[]  = [];

    activeWorkout.exercises.forEach((exercise, exerciseIndex) => {
      exercise.sets.forEach((set, setIndex) => {
        workoutSets.push({
          workout_id: data.id,
          exercise_id: exercise.exercise_id,
          exercise_position: exerciseIndex + 1,
          set_number: setIndex + 1,
          weight_kg: set.weight,
          reps: set.reps,
        });
      });
    });

    const { error: setsError } = await supabase
     .from("workout_sets")
      .insert(workoutSets);

      if(setsError){
        console.log(setsError.message);
        return;
      }
      router.back();
      setActiveWorkout(null);
      reload();
  };
  

  const cancelWorkout = () => {
    setActiveWorkout(null);
  };

  const updateName = (name: string) => {
    if(!activeWorkout ) return;

    setActiveWorkout({...activeWorkout, name: name});

  }

  const addExercise = (exercise: Exercise) => {
    
    if(!activeWorkout ) return;

    // Stopt duplicatie
    if(activeWorkout.exercises.find((existingExercise) => existingExercise.exercise_id === exercise.id)) return;

    setActiveWorkout({...activeWorkout, exercises: [...activeWorkout?.exercises , 
      {exercise_id: exercise.id, image:exercise.image, name: exercise.name, 
        sets: [{setNumber: 1, weight: 0, reps: 0, completed:false}]}]})

};

const deleteExercise = (exerciseId : string) => {
  if(!activeWorkout) return;

  const exerciseIndex = activeWorkout.exercises.findIndex((exercise) => exercise.exercise_id === exerciseId);

  if(exerciseIndex === -1) return;

  const newExercises = [...activeWorkout.exercises];

  newExercises.splice(exerciseIndex, 1);

  setActiveWorkout({...activeWorkout, exercises: newExercises});

}

const addSetToExercise = (set : ActiveSet, exerciseId: string) => {

  if(!activeWorkout) return;
  
  const exerciseIndex = activeWorkout.exercises.findIndex((exercise) => exercise.exercise_id === exerciseId);
  
  if(exerciseIndex === -1) return;

  const newExercises = [...activeWorkout.exercises];


  // Set number kan verbeterd worden
  newExercises[exerciseIndex] = 
  {...newExercises[exerciseIndex], sets: [...newExercises[exerciseIndex].sets, 
    {...set, setNumber: newExercises[exerciseIndex].sets.length + 1 } ]}

  setActiveWorkout({...activeWorkout, exercises: newExercises});

}

const deleteSet = (setIndex: number, exerciseId : string) => {

  if(!activeWorkout) return;
  
  const exerciseIndex = activeWorkout.exercises.findIndex((exercise) => exercise.exercise_id === exerciseId);
  
  if(exerciseIndex === -1) return;

  const newExercises = [...activeWorkout.exercises];

  const newSets = [...newExercises[exerciseIndex].sets];

  if(setIndex === -1) return;

  newSets.splice(setIndex, 1);

  if(newSets.length === 0) return;

  newExercises[exerciseIndex] = {...newExercises[exerciseIndex],
    sets: newSets.map((set, index) => ({
      ...set,
      setNumber: index + 1,
    })),
  };
  
  setActiveWorkout({...activeWorkout, exercises: newExercises});

}

const updateReps = (setIndex: number, exerciseId : string, reps: number) => {

  if(!activeWorkout) return;
  
  const exerciseIndex = activeWorkout.exercises.findIndex((exercise) => exercise.exercise_id === exerciseId);
  
  if(exerciseIndex === -1) return;

  const newExercises = [...activeWorkout.exercises];

  const newSets = [...newExercises[exerciseIndex].sets];

  if(setIndex === -1) return;

  newSets[setIndex] = {...newSets[setIndex], reps: reps };

  newExercises[exerciseIndex] = {...newExercises[exerciseIndex],sets: newSets};

  setActiveWorkout({...activeWorkout, exercises: newExercises});

}

const updateWeight = (setIndex: number, exerciseId : string, weight: number) => {

  if(!activeWorkout) return;
  
  const exerciseIndex = activeWorkout.exercises.findIndex((exercise) => exercise.exercise_id === exerciseId);
  
  if(exerciseIndex === -1) return;

  const newExercises = [...activeWorkout.exercises];

  const newSets = [...newExercises[exerciseIndex].sets];

  
  if(setIndex === -1) return;

  newSets[setIndex] = {...newSets[setIndex], weight: weight };

  newExercises[exerciseIndex] = {...newExercises[exerciseIndex],sets: newSets};

  setActiveWorkout({...activeWorkout, exercises: newExercises});

}


  return (
    <WorkoutContext.Provider
      value={{
        activeWorkout: activeWorkout, 
        startEmptyWorkout: startEmptyWorkout,
        addExercise: addExercise,
        addSetToExercise: addSetToExercise,
        deleteSet: deleteSet,
        deleteExercise: deleteExercise,
        updateReps: updateReps,
        updateWeight: updateWeight,
        updateName: updateName,
        cancelWorkout: cancelWorkout,
        finishWorkout: finishWorkout,
        getExerciseById: getExerciseById,
        startRoutine: startRoutine,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
};

export default WorkoutProvider;