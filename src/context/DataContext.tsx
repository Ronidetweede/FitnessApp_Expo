import { Workout, Routine, WorkoutSet } from "@/types/types";
import { supabase } from "../lib/supabase";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { convertTabPropsToOptions } from "expo-router/build/native-tabs/NativeTabTrigger.js";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface IDataContext {
  weightUnit: "kg" | "lbs",
  workouts: Workout[];
  routines: Routine[];
  loading: boolean;
  error: string | null;
  getWorkoutById: (id: string) => Workout | undefined;
  getWorkoutSetsById: (id : string) => Promise<WorkoutSet[] | undefined>;
  getMonthlyWorkoutTime : () => number;
  getMonthlyWorkouts: () => number;
  reload : () => void;
  loadWeightUnit: () => void;
  updateWeightUnit: (unit : "kg" | "lbs") => void;
  displayWeight : (weight : number) => number | undefined;
}

export const DataContext = createContext<IDataContext>({
    weightUnit: "kg",
    workouts: [],
    routines: [],
    loading: false,
    error: null,
    getWorkoutById: () => undefined,
    getWorkoutSetsById: async() => undefined,
    getMonthlyWorkoutTime: () => 0,
    getMonthlyWorkouts: () => 0,
    reload: () => {},
    loadWeightUnit: () => {},
    updateWeightUnit: () => {},
    displayWeight: () => undefined,
});


const DataProvider = ({children} : {children : ReactNode}) => {
    const { session } = useContext(AuthContext);
    const userId = session?.user.id;

    const [routines, setRoutines] = useState<Routine[]>([]);
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [weightUnit, setWeightUnit] = useState<"kg"|"lbs">("lbs");

    // Pagina herladen
    const [trigger, setTrigger] = useState(0);

    const reload = () => {
    setTrigger((prev) => prev + 1);};

    const getWorkoutById = (id : string) : Workout | undefined => {
        
        const workout = workouts.find((workout) => id === workout.id);


        return workouts.find((workout) => id === workout.id);
    }

    const loadWeightUnit = async() => {
        if(!userId) return;

        const storedUnit = await AsyncStorage.getItem(`weightUnit_${userId}`);

        setWeightUnit(storedUnit === "lbs" ? "lbs" : "kg" );
    }

    const updateWeightUnit = async( unit : "kg" | "lbs") => {

        if(!userId) return;
        
        await AsyncStorage.setItem(`weightUnit_${userId}` , unit);
        setWeightUnit(unit);
    }

    const displayWeight = (weight : number) => {
        let weightToReturn = weight;

        if (weightUnit === "lbs") {
            weightToReturn = Number((weight * 2.20462262).toFixed(2));
        }
        
        return weightToReturn;
    }

    useEffect(() => {
        setWeightUnit("kg");

        if(userId) loadWeightUnit();
    }, [userId]);

    const getWorkoutSetsById = async (id: string) : Promise<WorkoutSet[] | undefined> => {

        const workoutSets = await supabase.from("workout_sets").select("*").eq("workout_id",id);

        if(workoutSets.error) return;

        return workoutSets.data;
    }

    const getMonthlyWorkouts = () : number => {

        let amountWorkouts = 0;

        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        const workoutsThisMonth = workouts.filter((workout) => {

            const performedDate = new Date(workout.finished_at);

        return currentMonth === performedDate.getMonth() && currentYear === performedDate.getFullYear();
        })


        amountWorkouts = workoutsThisMonth.length;

        return amountWorkouts;

    }

    const getMonthlyWorkoutTime = () : number => {

        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        const workoutsThisMonth = workouts.filter((workout) => {

            const performedDate = new Date(workout.finished_at);

        return currentMonth === performedDate.getMonth() && currentYear === performedDate.getFullYear();
        })

        let totalTime = 0; 

        workoutsThisMonth.forEach((workout) => {
            const startWorkout = new Date(workout.started_at).getTime();
            const endWorkout = new Date(workout.finished_at).getTime();

            totalTime += endWorkout - startWorkout;

        })

        return totalTime;

    }

    useEffect(() => {
        setRoutines([]);
        setWorkouts([]);
        setError(null);

        if(!userId) {
            setLoading(false);
            return;
        }

        let cancel = false;

        const loadData = async() => {
            setLoading(true);
            
            const workoutsData = await supabase.from("workouts").select("*, workout_sets(*)")
            .eq("user_id",userId).order("finished_at", {ascending : false}); 
            
            const routinesData = await supabase.from("routines").select("*, routine_exercises(*, routine_sets(*))")
            .eq("user_id",userId); 


        if (cancel) {
            return;
        }

        if(workoutsData.error) {
            setError(workoutsData.error.message);
        }else{
            setWorkouts(workoutsData.data);
        }

        if(routinesData.error) {
            setError(routinesData.error.message);
        }else{
            setRoutines(routinesData.data);
        }
        setLoading(false);
    }

        loadData();

        return () => {
            cancel = true;
        }
    },[userId, trigger])

return <>
    <DataContext.Provider value={{routines: routines, workouts: workouts
        ,loading: loading,
         error: error,
         getWorkoutById: getWorkoutById,
         getWorkoutSetsById: getWorkoutSetsById,
         getMonthlyWorkoutTime: getMonthlyWorkoutTime,
         getMonthlyWorkouts: getMonthlyWorkouts,
         reload : reload,
         loadWeightUnit : loadWeightUnit,
         updateWeightUnit: updateWeightUnit,
         weightUnit: weightUnit,
         displayWeight: displayWeight
         }}>

        {children}
    </DataContext.Provider>
</>
};


export default DataProvider;


