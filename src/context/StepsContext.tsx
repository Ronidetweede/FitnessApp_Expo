import { supabase } from "@/lib/supabase";
import { Pedometer } from "expo-sensors";
import { useState, useEffect, ReactNode, createContext, useContext } from "react";
import {AuthContext} from "./AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { StoredSteps } from "@/types";

interface IStepsContext {
    steps: number,
    stepGoal: number,
    stepPercentage: number,
    stepTodo: number,
    isAvailable: boolean,
    hasPermission: boolean
    updateStepGoal: (stepGoal : number) => void;
}

export const StepContext = createContext<IStepsContext>({
    steps: 0,
    stepGoal: 8000,
    stepPercentage: 0,
    stepTodo: 0,
    isAvailable: false,
    hasPermission: false,
    updateStepGoal: () => {},

});

const StepProvider = ({children}: {children: ReactNode}) => {
    
    const { session } = useContext(AuthContext);
    const userId = session?.user.id;

    const [steps, setSteps] = useState(0);
    const [stepGoal, setStepGoal] = useState(8000);
    const [stepTodo, setStepTodo] = useState(0);
    const [stepPercentage, setStepPercentage] = useState(0);
    const [isAvailable, setIsAvailable] = useState(false);
    const [hasPermission, setHasPermission] = useState(false);
    const [stepGoalLoaded, setStepGoalLoaded] = useState(false);

    useEffect(() => {
         if (!userId || !stepGoalLoaded) return;

         const loadStorage = async () => {
             await loadStepsAsyncStorage();
         }

         loadStorage();

    }, [userId, stepGoalLoaded]);

    useEffect(() => {
        if (!userId || !stepGoalLoaded) return;

         saveStepsAsyncStorage();

    }, [steps, stepGoal, userId, stepGoalLoaded]);

    useEffect(()=> {

        if(!userId) return;

        const loadStepGoal = async () => {

            const today = new Date()

            const {data, error} = await supabase
            .from("profiles")
            .select("step_goal")
            .eq("id",userId)
            .single()

            if(error) return

            setStepGoalLoaded(true);
            setStepGoal(data.step_goal)
        }

        loadStepGoal();
    }, [userId])

    useEffect(()=> {

        if(!isAvailable || !hasPermission) return;
        
        const startingSteps = steps;

        const subscription = Pedometer.watchStepCount((result) => {setSteps(startingSteps + result.steps)});

        return() => subscription.remove();

    }, [isAvailable, hasPermission, stepGoalLoaded])

    useEffect(() => {
    
        let percentageSteps = 0;
        
        if (steps !== 0) {

            percentageSteps = Math.floor((steps / stepGoal) * 100);
            
            if(percentageSteps > 100){

                percentageSteps = 100;

            }
        }
        
        setStepPercentage(percentageSteps);
        
        if (stepGoal > steps) {
            setStepTodo(stepGoal - steps);
        }else{
            setStepTodo(0);
        }
    }, [steps, stepGoal])

    useEffect(() => {
        const checkAvailable = async () => {
            const available = await Pedometer.isAvailableAsync();
            setIsAvailable(available);

            if (available) {
            const permission = await Pedometer.getPermissionsAsync();
            setHasPermission(permission.granted);
            }
        };
        checkAvailable();
        }, []);

    const saveStepsAsyncStorage = async () => {
        if(!userId) return;

        const storedSteps : StoredSteps = {
            date: new Date().toDateString(),
            steps: steps,
            step_goal: stepGoal
        };

        await AsyncStorage.setItem(
            `dailysteps_${userId}`,
            JSON.stringify(storedSteps)
        )
    }

    const loadStepsAsyncStorage = async () => {
        if(!userId) return;


        const today = new Date().toDateString();

        const storedStepsJSON = await AsyncStorage.getItem(`dailysteps_${userId}`);

        if(!storedStepsJSON) return;

        const storedStepsData : StoredSteps = JSON.parse(storedStepsJSON);

        if (storedStepsData.date === today) {
            setSteps(storedStepsData.steps);
            setStepGoal(storedStepsData.step_goal);            
        }else{
            const {error} = await supabase
            .from("daily_steps")
            .insert({
                date: today,
                steps: steps,
                stepGoal: stepGoal
            }).eq("user_id", userId)

            const newAsyncData : StoredSteps = {
                date: today,
                steps: 0,
                step_goal: storedStepsData.step_goal
            };

            await AsyncStorage.setItem(
                `dailysteps_${userId}`,
                JSON.stringify(newAsyncData)
            );

            setSteps(0);
            setStepGoal(storedStepsData.step_goal);
        }
    }


    const checkAvailable = async() => {

        const available = await Pedometer.isAvailableAsync();
        setIsAvailable(available);

        if(available){
            const hasPermission = (await Pedometer.getPermissionsAsync()).granted;
            setHasPermission(hasPermission);
        }

        const permission = await Pedometer.getPermissionsAsync();

        setHasPermission(permission.granted);

    }

    const updateStepGoal = async (updatedStepGoal: number) => {

        if (!userId || updatedStepGoal <= 0) return;

        const today = new Date()

        const { error } = await supabase
            .from("daily_steps")
            .upsert({
                user_id: userId,
                date: today,
                step_goal: updatedStepGoal
        },{
            onConflict: "user_id,date",
            defaultToNull: false
        });

        if (error) {
            console.log(error.message);
            return;
        }

        const {error : profileError} = await supabase
        .from("profiles")
        .update({
            step_goal: updatedStepGoal
        }
        ).eq("id",userId);

        if(profileError) {
            console.log(profileError.message);
            return;
        }

        setStepGoal(updatedStepGoal);
        };

    return(
        <StepContext.Provider value={{
            steps, 
            stepGoal, 
            stepPercentage,
            stepTodo,
            isAvailable, 
            hasPermission,
            updateStepGoal,
            }}>
        {children}
        </StepContext.Provider>
    )
}

export default StepProvider;