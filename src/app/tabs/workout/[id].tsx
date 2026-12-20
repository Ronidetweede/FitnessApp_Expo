// Maak een flatlist header en een flatlist voor de reps enzo.
// Stack voor oefening

import { ThemedView } from "@/components/themed-view";
import { integrateWithRouter, router, Stack, useLocalSearchParams } from "expo-router";
import { Host, Text as SwiftText } from '@expo/ui/swift-ui';
import { ScrollView, View, Image, Text, Pressable, StyleSheet, FlatList, TextInput, Alert } from "react-native";
import { font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { useContext, useEffect, useState } from "react";
import { WorkoutContext } from "@/context/WorkoutContext";
import type {  ActiveExercise, ActiveSet, Exercise, Workout, WorkoutSet } from "@/types/types";
import { DataContext } from "@/context/DataContext";



const ExcerciseBoxComponent = ({workout, workoutSet, excercise} : {workout : Workout, workoutSet: WorkoutSet[], excercise: Exercise}) => {
  
  const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";

  return(
    <View style={styles.cardLined}>
      <View style={styles.exerciseRow}>
        <Image source={{uri: baseUrl + excercise.image}} style={{width:30, height:30}}></Image>
        <Text style={styles.bigText}>{excercise.name}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.valueRowExerciseText}>SET</Text>
        <Text style={styles.valueRowExerciseText}>PREVIOUS</Text>
        <Text style={styles.valueRowExerciseText}>KG</Text>
        <Text style={styles.valueRowExerciseText}>REPS</Text>
      </View>
      <FlatList 
        style={{gap:20}}
        data={workoutSet}
        renderItem={({item, index}) => <ExcerciseAmountComponent index={index} set={item} excerciseId={item.exercise_id}/>}
      />
    </View>
)
}

const ExcerciseAmountComponent = ({set , index, excerciseId} : {excerciseId: string, set: WorkoutSet, index: number}) => {

  return(
    <View style={styles.valueRowExcercises}>
      <Text style={styles.valueRowExerciseText}>{index + 1}</Text>
      <Text style={styles.valueRowExerciseText}>{set.reps ?? 0}x{set.weight_kg ?? 0}</Text>
      <Text style={styles.valueRowExerciseText}>{set.weight_kg}</Text>
      <Text style={styles.valueRowExerciseText}>{set.reps}</Text>
    </View>
  )
}

const ActiveWorkout = () => {

  const [workout, setWorkout] = useState<Workout>();
  const [workoutSets, setWorkoutSets] = useState<WorkoutSet[]>();
  const [workoutExercises, setWorkoutExercises] = useState<Exercise[]>();

  
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const {getExerciseById} = useContext(WorkoutContext);
  
  const {getWorkoutById, getWorkoutSetsById} = useContext(DataContext);

  useEffect(() => {
      const loadWorkoutSets = async () => {

          const workoutToSet = await getWorkoutById(id);
          const workoutSetsToSet = await getWorkoutSetsById(id);
          const workoutExercisesToSet: Exercise[] = [];

          workoutSetsToSet?.forEach((set) => {
              const exercise = getExerciseById(set.exercise_id);

              if (exercise && !workoutExercisesToSet.find(
                  (el) => el.id === exercise.id
              )) {
                  workoutExercisesToSet.push(exercise);
              }
          });

          setWorkout(workoutToSet);
          setWorkoutSets(workoutSetsToSet);
          setWorkoutExercises(workoutExercisesToSet);
      };

      loadWorkoutSets();

  }, [id]);

  // Vragen of dit slim is
  
  if (!workout || !workoutSets) {
    return <Text>...Loading</Text>
  }

  let totalWeight : number = 0;

  workoutSets.forEach(set => {
    totalWeight += set.reps * set.weight_kg
  });

  const startTime =  new Date(workout.started_at).getTime();
  const endTime =  new Date(workout.finished_at).getTime();
  const datePerformed = new Date (workout.started_at).toLocaleDateString("nl-Be");


  let timeSpent  = endTime - startTime;
  const hours = Math.floor(timeSpent / 3600000);
  const minutes = Math.floor((timeSpent / 60000) % 60);
  const seconds = Math.floor((timeSpent / 1000) % 60);

  return (
    
  <ThemedView style={styles.main}>
  <Stack.Screen
      options={{ title: "Oefening details" }}
    />
    <ScrollView contentContainerStyle={styles.content}>
      
        <View>
          <Text style={styles.greeting}>{workout.name}</Text>
          <Text>Gepresteerd op {datePerformed}</Text>
        </View>
        <View style={styles.fadedBackGround}>
          <View >
            <Text>Verstreken tijd</Text>

      <Text style={{ fontSize: 22,color:"#000000"}}>{hours}h {minutes}m {seconds}s</Text>
        </View>

          <View>
            <Text>Totaal volume</Text>
            <Text style={[styles.bigText, {textAlign:"end"}]}>{totalWeight} kg</Text>
          </View>
        </View>

      <FlatList data={workoutExercises} renderItem={({item}) => 
      <ExcerciseBoxComponent workout={workout} workoutSet={workoutSets.filter((set) => set.exercise_id === item.id)} excercise={item} />
        }>
        
      </FlatList>

      </ScrollView>
    </ThemedView>
  );
}

export default ActiveWorkout;

const styles = StyleSheet.create({

  textInputExercise:{borderWidth: 1 , borderColor: "000000", padding: 6, borderRadius: 8, width:40, textAlign:"right"},

  fadedBackGround:{backgroundColor:"#F3F3F3", display:"flex", flexDirection:"row", justifyContent:"space-between", padding: 24, borderRadius:8},
  main: {
    paddingLeft: 16,
    paddingRight: 16,
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 100,
  },
  imageContainer: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: "#66666643",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  image: { alignSelf: "center" },
  rowWorkout: {
    flexDirection: "row",
    display: "flex",
    gap: 12,
    alignContent: "center",
    alignItems: "center",
  },
  valueRowExerciseText: {
    width: 70,
    textAlign:"center"
  },
  valueRowExcercises:{
    flexDirection: "row",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap:10,
    borderBottomWidth:1,
    borderBottomColor:"#737373"
    },
  exerciseRow:{
    flexDirection: "row",
    display: "flex",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",
  },
  valueRow: {
    flexDirection: "row",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap:10,
  },
  valueCol: {
    flexDirection: "column",
    display: "flex",
    justifyContent: "space-between",
  },
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 50 },
  containerWorkout: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomColor: "#3a3a3a63",
    borderBottomWidth: 1,
    gap: 6,
  },
  content: { padding: 16, gap: 16 },
  greeting: { fontSize: 28, fontWeight: "bold", color: "#000" },
  date: { fontSize: 14, color: "#666" },
  cardcolored: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#f5f5f5",
    gap: 12,
  },
  cardLined: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D6D6D6",
    gap: 12,
  },

  buttonFilled: {
    height: 54,
    backgroundColor: "#171717",
    borderRadius: 8,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    alignContent: "center",
  },

  buttonLined: {
    height: 54,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderColor: "#171717",
    borderWidth: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
  buttonLinedText: { color: "#171717", fontSize: 16, fontWeight: "700" },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },

  textSmall: { fontSize: 12 },
  cardTitle: { fontSize: 18, fontWeight: "600", color: "#000" },
  bigText: { fontSize: 22, fontWeight: "bold", color: "#000" },
  text: { color: "#333" },
});