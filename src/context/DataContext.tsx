import { Workout, Routine, WorkoutSet } from "@/types/types";
import { supabase } from "../lib/supabase";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

interface IDataContext {
  workouts: Workout[];
  routines: Routine[];
  loading: boolean;
  error: string | null;
  getWorkoutById: (id: string) => Workout | undefined;
  getWorkoutSetsById: (id : string) => Promise<WorkoutSet[] | undefined>;
  getMonthlyWorkoutTime : () => number;
  getMonthlyWorkouts: () => number;
  reload : () => void;
}

export const DataContext = createContext<IDataContext>({
    workouts: [],
    routines: [],
    loading: false,
    error: null,
    getWorkoutById: () => undefined,
    getWorkoutSetsById: async() => undefined,
    getMonthlyWorkoutTime: () => 0,
    getMonthlyWorkouts: () => 0,
    reload: () => {},
});


const DataProvider = ({children} : {children : ReactNode}) => {
    const { session } = useContext(AuthContext);
    const userId = session?.user.id;

    const [routines, setRoutines] = useState<Routine[]>([]);
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Pagina herladen
    const [trigger, setTrigger] = useState(0);

    const reload = () => {
    setTrigger((prev) => prev + 1);};

    const getWorkoutById = (id : string) : Workout | undefined => {
        
        const workout = workouts.find((workout) => id === workout.id);

        console.log("hey");
        console.log(workout?.name);


        return workouts.find((workout) => id === workout.id);
    }

    const getWorkoutSetsById = async (id: string) : Promise<WorkoutSet[] | undefined> => {

        const workoutSets = await supabase.from("workout_sets").select("*").eq("workout_id",id);

        if(workoutSets.error) return;

        return workoutSets.data;
    }

    const getMonthlyWorkouts = () : number => {

        let amountWorkouts = 0;

        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        const workoutsThisMonth = workouts.filter((el) => {

            const performedDate = new Date(el.finished_at);

        return currentMonth === performedDate.getMonth() && currentYear === performedDate.getFullYear();
        })


        amountWorkouts = workoutsThisMonth.length;

        return amountWorkouts;

    }

    const getMonthlyWorkoutTime = () : number => {

        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        const workoutsThisMonth = workouts.filter((el) => {

            const performedDate = new Date(el.finished_at);

        return currentMonth === performedDate.getMonth() && currentYear === performedDate.getFullYear();
        })

        let totalTime = 0; 

        workoutsThisMonth.forEach((el) => {
            const startWorkout = new Date(el.started_at).getTime();
            const endWorkout = new Date(el.finished_at).getTime();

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
            
            const workoutsData = await supabase.from("workouts").select("*")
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
         }}>

        {children}
    </DataContext.Provider>
</>
};


export default DataProvider;


