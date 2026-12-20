import { ActiveRoutine, ActiveRoutineSet, Exercise } from "@/types/types";
import { validatePathConfig } from "expo-router/build/react-navigation/index.js";
import { act, Children, createContext, ReactNode, useContext, useState } from "react";
import excercisesData  from "@/Data/exercises.json";
import { supabase } from "@/lib/supabase";
import {DataContext} from "./DataContext";

interface IRoutineContext {
    activeRoutine: ActiveRoutine | null,
    startEmptyRoutine : () => void,
    addExerciseToRoutine : (exercise: Exercise) => void;
    deleteExercise: (excerciseId: string) => void;
    addSetToExercise: (excerciseId: string) => void;
    deleteSet: (setNumber : number, excerciseId: string) => void;
    updateName: (name: string) => void;
    cancelRoutine: () => void;
    finishRoutine: () => Promise<void>;
}

export const RoutineContext = createContext<IRoutineContext>({
    activeRoutine: null,
    startEmptyRoutine: () => {},
    addExerciseToRoutine: () => {},
    deleteExercise: () => {},
    addSetToExercise: () => {},
    deleteSet: () => {},
    updateName: () => {},
    cancelRoutine: () => {},
    finishRoutine: async () => {},
});

const RoutineProvider = ({children} : {children: ReactNode}) => {

    const [activeRoutine, setActiveRoutine] = useState<ActiveRoutine | null>(null);

    const excercises = excercisesData as Exercise[];

    const {reload} = useContext(DataContext);
    
    const startEmptyRoutine = () => {
        if(activeRoutine !== null) return;

        const newRoutine : ActiveRoutine = {
            name: "",
            exercises: []
        }
        setActiveRoutine(newRoutine);
    } 

    const finishRoutine = async() => {

    if(!activeRoutine) return;

    const {data, error} = await supabase
      .from("routines")
      .insert({
        name: activeRoutine.name,
      }).select().single();

    if(error || !data){
      console.log(error?.message);
      return;
    }

    for(const exercise of activeRoutine.exercises){

      const {data: exerciseData, error: exerciseError} = await supabase
        .from("routine_exercises")
        .insert({
          routine_id: data.id,
          exercise_id: exercise.exercise_id,
          position: exercise.position,
        }).select().single();

      if(exerciseError || !exerciseData){
        console.log(exerciseError?.message);
        return;
      }

      const routineSets = exercise.sets.map((set, index) => ({
        routine_exercise_id: exerciseData.id,
        set_number: index + 1,
        weight_kg: set.weight,
        reps: set.reps,
      }));

      if(routineSets.length === 0) continue;

      const {error: setsError} = await supabase
        .from("routine_sets")
        .insert(routineSets);

      if(setsError){
        console.log(setsError.message);
        return;
      }
    }
    console.log("Routine Saved");
    setActiveRoutine(null);
    reload();
};

    const cancelRoutine = () => {
        setActiveRoutine(null);
    };

    
    const updateName = (name: string) => {
    if(!activeRoutine ) return;

    setActiveRoutine({...activeRoutine, name: name});

  }


    const addExerciseToRoutine = (excercise: Exercise) => {

        if (!activeRoutine) return;

        if (activeRoutine.exercises.find(
            (el) => el.exercise_id === excercise.id
        )) return;

        setActiveRoutine({
            ...activeRoutine,
            exercises: [
                ...activeRoutine.exercises,
                {
                    exercise_id: excercise.id,
                    image: excercise.image,
                    name: excercise.name,
                    position: activeRoutine.exercises.length + 1,
                    sets: [
                        {
                            set_number: 1,
                            weight: null,
                            reps: null
                        }
                    ]
                }
            ]
        });
    };

    const deleteExercise = (exerciseId: string) => {

        if (!activeRoutine) return;

        const indexExercise = activeRoutine.exercises.findIndex(
            (el) => el.exercise_id === exerciseId
        );

        if (indexExercise === -1) return;

        const newExercises = [...activeRoutine.exercises];

        newExercises.splice(indexExercise, 1);

        const updatedExercises = newExercises.map((el, index) => ({
            ...el,
            position: index + 1
        }));

        setActiveRoutine({
            ...activeRoutine,
            exercises: updatedExercises
        });
    };

    const addSetToExercise = (excerciseId: string) => {

    if (!activeRoutine) return;

    const indexExercise = activeRoutine.exercises.findIndex(
        (el) => el.exercise_id === excerciseId
    );

    if (indexExercise === -1) return;

    const newExercises = [...activeRoutine.exercises];

    const newSet: ActiveRoutineSet = {
        set_number: newExercises[indexExercise].sets.length + 1,
        weight: null,
        reps: null
    };

    newExercises[indexExercise] = {
        ...newExercises[indexExercise],
        sets: [...newExercises[indexExercise].sets, newSet]
    };

    setActiveRoutine({
        ...activeRoutine,
        exercises: newExercises
    });
};

    const deleteSet = (setIndex: number, excerciseId: string) => {

    if (!activeRoutine) return;

    const indexExercise = activeRoutine.exercises.findIndex(
        (el) => el.exercise_id === excerciseId
    );

    if (indexExercise === -1) return;

    const newExercises = [...activeRoutine.exercises];

    const newSets = [...newExercises[indexExercise].sets];

    if (setIndex < 0 || setIndex >= newSets.length) return;

    newSets.splice(setIndex, 1);

    const updatedSets = newSets.map((el, index) => ({
        ...el,
        set_number: index + 1
    }));

    newExercises[indexExercise] = {
        ...newExercises[indexExercise],
        sets: updatedSets
    };

    setActiveRoutine({
        ...activeRoutine,
        exercises: newExercises
    });
};


    return (

        <RoutineContext.Provider value={{
            activeRoutine: activeRoutine,
            startEmptyRoutine,
            addExerciseToRoutine,
            addSetToExercise,
            deleteExercise,
            deleteSet,
            updateName,
            cancelRoutine,
            finishRoutine,

            }} >

            {children}
        </RoutineContext.Provider>

    )
};

export default RoutineProvider;