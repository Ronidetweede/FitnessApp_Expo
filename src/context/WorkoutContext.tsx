import { act, createContext, ReactNode, useContext, useState } from "react";
import type { ActiveExercise, ActiveSet, ActiveWorkout, Exercise, Routine, Workout } from "../types/types";
import excercisesData  from "@/Data/exercises.json";
import { supabase } from "@/lib/supabase";
import { DataContext } from "./DataContext";

interface IWorkoutContext {
  activeWorkout: ActiveWorkout | null;
  startEmptyWorkout: () => void;
  addExercise: (exercise: Exercise) => void;
  addSetToExercise: (set: ActiveSet, excerciseId: string) => void;
  deleteSet: (setNumber : number, excerciseId: string) => void;
  deleteExercise: (excerciseId: string) => void;
  updateReps: (setNumber : number, excerciseId: string, reps: number) => void;
  updateWeight: (setNumber : number, excerciseId: string, weight: number) => void;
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

  const excercises = excercisesData as Exercise[];

  // Promise kan ook maar onnodig??? Omdat het al lokaal is opgeslagen
  const getExerciseById = (id: string): Exercise | undefined => {

    return excercises.find((el) => el.id === id );
    
  } 

  const startEmptyWorkout = () => {
  if (activeWorkout !== null) return;

  const newWorkout: ActiveWorkout = {
    name: "Unnamed Workout",
    routine_id: null,
    started_at: new Date(),
    exercises: [],
  };

  setActiveWorkout(newWorkout);

};

  const startRoutine = (routine : Routine) => {

    if (activeWorkout) return;

    const exercises: ActiveExercise[] = [];

    routine.routine_exercises.forEach((exer) => {
      
      const exercise : Exercise | undefined = getExerciseById(exer.exercise_id);

      if (exercise) {

        exercises.push({
          name: exercise.name,
          exercise_id: exercise.id,
          image: exercise.image,
          sets: exer.routine_sets.map((set) => ({
            set_Number: set.set_number,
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

    const {data, error} = await supabase
    .from("workouts")
    .insert({
      name: activeWorkout?.name,
      routine_id: activeWorkout?.routine_id,
      started_at: activeWorkout?.started_at,
      finished_at: new Date().toISOString(),
    }).select().single();

    // Any mss fout
    const workoutSets : any = [];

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

  const addExercise = (excercise: Exercise) => {
    
    if(!activeWorkout ) return;

    // Stopt duplicatie
    if(activeWorkout.exercises.find((el) => el.exercise_id === excercise.id)) return;

    setActiveWorkout({...activeWorkout, exercises: [...activeWorkout?.exercises , 
      {exercise_id: excercise.id, image:excercise.image, name: excercise.name, 
        sets: [{set_Number: 1, weight: 0, reps: 0, completed:false}]}]})

};

const deleteExercise = (exerciseId : string) => {
  if(!activeWorkout) return;

  const indexExercise = activeWorkout.exercises.findIndex((el) => el.exercise_id === exerciseId);

  if(indexExercise === -1) return;

  const newExercises = activeWorkout.exercises;

  newExercises.splice(indexExercise, 1);

  setActiveWorkout({...activeWorkout, exercises: newExercises});

}

const addSetToExercise = (set : ActiveSet, excerciseId: string) => {

  if(!activeWorkout) return;
  
  const indexExercise = activeWorkout.exercises.findIndex((el) => el.exercise_id === excerciseId);
  
  if(indexExercise === -1) return;

  const newExercises = [...activeWorkout.exercises];


  // Set number kan verbeterd worden
  newExercises[indexExercise] = 
  {...newExercises[indexExercise], sets: [...newExercises[indexExercise].sets, 
    {...set, set_Number: newExercises[indexExercise].sets.length + 1 } ]}

  setActiveWorkout({...activeWorkout, exercises: newExercises});

}

const deleteSet = (setIndex: number, excerciseId : string) => {

  if(!activeWorkout) return;
  
  const indexExercise = activeWorkout.exercises.findIndex((el) => el.exercise_id === excerciseId);
  
  if(indexExercise === -1) return;

  const newExercises = [...activeWorkout.exercises];

  const newSets = [...newExercises[indexExercise].sets];

  if(setIndex === -1) return;

  newSets.splice(setIndex, 1);

  newExercises[indexExercise] = {...newExercises[indexExercise],
    sets: newSets.map((set, index) => ({
      ...set,
      set_number: index + 1,
    })),
  };
  
  setActiveWorkout({...activeWorkout, exercises: newExercises});

}

const updateReps = (setIndex: number, excerciseId : string, reps: number) => {

  if(!activeWorkout) return;
  
  const indexExercise = activeWorkout.exercises.findIndex((el) => el.exercise_id === excerciseId);
  
  if(indexExercise === -1) return;

  const newExercises = [...activeWorkout.exercises];

  const newSets = [...newExercises[indexExercise].sets];

  if(setIndex === -1) return;

  newSets[setIndex] = {...newSets[setIndex], reps: reps };

  newExercises[indexExercise] = {...newExercises[indexExercise],sets: newSets};

  setActiveWorkout({...activeWorkout, exercises: newExercises});

}

const updateWeight = (setIndex: number, excerciseId : string, weight: number) => {

  if(!activeWorkout) return;
  
  const indexExercise = activeWorkout.exercises.findIndex((el) => el.exercise_id === excerciseId);
  
  if(indexExercise === -1) return;

  const newExercises = [...activeWorkout.exercises];

  const newSets = [...newExercises[indexExercise].sets];

  
  if(setIndex === -1) return;

  newSets[setIndex] = {...newSets[setIndex], weight: weight };

  newExercises[indexExercise] = {...newExercises[indexExercise],sets: newSets};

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