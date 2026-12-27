import { ActiveRoutine, ActiveRoutineSet, Exercise } from "@/types/types";
import { validatePathConfig } from "expo-router/build/react-navigation/index.js";
import { act, Children, createContext, ReactNode, useContext, useState } from "react";
import exercisesData  from "@/Data/exercises.json";
import { supabase } from "@/lib/supabase";
import {DataContext} from "./DataContext";
import {AuthContext} from "./AuthContext";
import { Alert } from "react-native";

interface IRoutineContext {
    activeRoutine: ActiveRoutine | null,
    startEmptyRoutine : () => void,
    addExerciseToRoutine : (exercise: Exercise) => void;
    deleteExercise: (exerciseId: string) => void;
    addSetToExercise: (exerciseId: string) => void;
    deleteSet: (setNumber : number, exerciseId: string) => void;
    updateName: (name: string) => void;
    cancelRoutine: () => void;
    finishRoutine: () => Promise<void>;
    deleteRoutine: (routineId: string) => Promise<void>;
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
    deleteRoutine: async () => {}
});

const RoutineProvider = ({children} : {children: ReactNode}) => {

    const {session} = useContext(AuthContext)
    
    const [activeRoutine, setActiveRoutine] = useState<ActiveRoutine | null>(null);
    const userId = session?.user.id;

    const exercises = exercisesData as Exercise[];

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


    const addExerciseToRoutine = (exercise: Exercise) => {

        if (!activeRoutine) return;

        if (activeRoutine.exercises.find(
            (existingExercise) => existingExercise.exercise_id === exercise.id
        )) return;

        setActiveRoutine({
            ...activeRoutine,
            exercises: [
                ...activeRoutine.exercises,
                {
                    exercise_id: exercise.id,
                    image: exercise.image,
                    name: exercise.name,
                    position: activeRoutine.exercises.length + 1,
                    sets: [
                        {
                            setNumber: 1,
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

        const exerciseIndex = activeRoutine.exercises.findIndex(
            (exercise) => exercise.exercise_id === exerciseId
        );

        if (exerciseIndex === -1) return;

        const newExercises = [...activeRoutine.exercises];

        newExercises.splice(exerciseIndex, 1);

        const updatedExercises = newExercises.map((exercise, index) => ({
            ...exercise,
            position: index + 1
        }));

        setActiveRoutine({
            ...activeRoutine,
            exercises: updatedExercises
        });
    };

    const addSetToExercise = (exerciseId: string) => {

    if (!activeRoutine) return;

    const exerciseIndex = activeRoutine.exercises.findIndex(
        (exercise) => exercise.exercise_id === exerciseId
    );

    if (exerciseIndex === -1) return;

    const newExercises = [...activeRoutine.exercises];

    const newSet: ActiveRoutineSet = {
        setNumber: newExercises[exerciseIndex].sets.length + 1,
        weight: null,
        reps: null
    };

    newExercises[exerciseIndex] = {
        ...newExercises[exerciseIndex],
        sets: [...newExercises[exerciseIndex].sets, newSet]
    };

    setActiveRoutine({
        ...activeRoutine,
        exercises: newExercises
    });
};

    const deleteRoutine = async(routineId : string) => {
        if(!userId) return;

          Alert.alert(
        "Routine verwijderen?",
        "Je verliest alle gegevens van deze routine.",
        [
        {
            text: "Nee",
            style: "cancel",
        },
        {
            text: "Ja, verwijderen",
            style: "destructive",
            onPress: async() => {
                const {error} = await supabase
                .from("routines")
                .delete()
                .eq("id", routineId)
                .eq("user_id", userId);

                if (error) {
                    console.log(error.message);
                    return;
                }
                reload();
                },
      },
    ]
  );


    } 

    const deleteSet = (setIndex: number, exerciseId: string) => {

    if (!activeRoutine) return;

    const exerciseIndex = activeRoutine.exercises.findIndex(
        (exercise) => exercise.exercise_id === exerciseId
    );

    if (exerciseIndex === -1) return;

    const newExercises = [...activeRoutine.exercises];

    const newSets = [...newExercises[exerciseIndex].sets];

    if (setIndex < 0 || setIndex >= newSets.length) return;

    newSets.splice(setIndex, 1);
    
    if(newSets.length === 0) return;

    const updatedSets = newSets.map((set, index) => ({
        ...set,
        setNumber: index + 1
    }));

    newExercises[exerciseIndex] = {
        ...newExercises[exerciseIndex],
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
            deleteRoutine,

            }} >

            {children}
        </RoutineContext.Provider>

    )
};

export default RoutineProvider;