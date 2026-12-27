import { pageStyles } from "@/constants/pageStyles";
import { ThemedView } from "@/components/themed-view";
import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, View, Image, Text, Pressable, StyleSheet, TextInput, Alert } from "react-native";
import { useContext, useEffect, useState } from "react";
import { WorkoutContext } from "@/context/WorkoutContext";
import type { Exercise, Workout, WorkoutSet } from "@/types/types";
import { DataContext } from "@/context/DataContext";

interface ExerciseSetRowProps {
  set: WorkoutSet,
  index: number
}

const ExerciseCard = ({workout, workoutSet, exercise} : {workout : Workout, workoutSet: WorkoutSet[], exercise: Exercise}) => {
  
  const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";

  const {weightUnit} = useContext(DataContext);

  return(
    <View style={styles.cardLined}>
      <View style={styles.exerciseRow}>
        <Image source={{uri: baseUrl + exercise.image}} style={styles.exerciseImage}></Image>
        <Text style={styles.exerciseName}>{exercise.name}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.setColumn}>SET</Text>
        <Text style={styles.previousColumn}>PREVIOUS</Text>
        <Text style={styles.column}>{weightUnit === "kg" ? "KG" : "LBS" }</Text>
        <Text style={styles.column}>REPS</Text>
      </View>
      {workoutSet.map((el, index) => 
      <ExerciseSetRow key={el.id} index={index} set={el} />
      )}
    </View>
)
}

const ExerciseSetRow = ({set , index} : ExerciseSetRowProps ) => {

    const {displayWeight} = useContext(DataContext);

  return(
    <View style={styles.valueRowExercises}>
      <Text style={styles.setNumber}>{index + 1}</Text>
      <Text style={styles.previous}>{set.reps ?? 0} x {displayWeight(set.weight_kg) ?? 0}</Text>
      <Text style={styles.valueRowExerciseText}>{displayWeight(set.weight_kg)}</Text>
      <Text style={styles.valueRowExerciseText}>{set.reps}</Text>
    </View>
  )
}

const WorkoutDetails = () => {

  const [workout, setWorkout] = useState<Workout>();
  const [workoutSets, setWorkoutSets] = useState<WorkoutSet[]>();
  const [workoutExercises, setWorkoutExercises] = useState<Exercise[]>();
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const {getExerciseById} = useContext(WorkoutContext);
  const {getWorkoutById, getWorkoutSetsById} = useContext(DataContext);
  const {displayWeight, weightUnit} = useContext(DataContext);


  useEffect(() => {
      const loadWorkoutSets = async () => {

          const workoutToSet = await getWorkoutById(id);
          const workoutSetsToSet = await getWorkoutSetsById(id);
          const workoutExercisesToSet: Exercise[] = [];

          workoutSetsToSet?.forEach((set) => {
              const exercise = getExerciseById(set.exercise_id);

              if (exercise && !workoutExercisesToSet.find(
                  (existingExercise) => existingExercise.id === exercise.id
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

  if (!workout || !workoutSets) {
    return <Text style={styles.empty}>...Loading</Text>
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
    
  <ThemedView style={[pageStyles.screen, pageStyles.detail]}>
  <Stack.Screen
      options={{ title: "Workout details" }}
    />
    <ScrollView contentContainerStyle={pageStyles.content}>
      
        <View style={styles.heading}>
          <Text style={pageStyles.detailTitle}>{workout.name}</Text>
          <Text style={pageStyles.subtitle}>Gepresteerd op {datePerformed}</Text>
        </View>
        <View style={styles.fadedBackGround}>
          <View >
            <Text style={styles.metricLabel}>Verstreken tijd</Text>

      <Text style={styles.metricValue}>{hours}h {minutes}m {seconds}s</Text>
        </View>

          <View>
            <Text style={styles.metricLabel}>Totaal volume</Text>
            <Text style={styles.metricValue}>{displayWeight(totalWeight)} {weightUnit === "kg" ? "KG" : "LBS" }</Text>
          </View>
        </View>

      {workoutExercises?.map((el => 
        <ExerciseCard key={el.id} workout={workout} workoutSet={workoutSets.filter((set) => set.exercise_id === el.id)} exercise={el} />
      ))}

      </ScrollView>
    </ThemedView>
  );
}

export default WorkoutDetails;

const styles = StyleSheet.create({
  heading: { gap: 4 },
  valueRow: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 28 },
  cardLined: { marginBottom: 22, paddingTop: 4 },
  empty: {
    fontSize: 15,
    lineHeight: 21,
    color: "#A1A1AA",
    textAlign: "center",
    paddingVertical: 30,
  },
  fadedBackGround: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    justifyContent: "space-between",
    flexWrap: "wrap",
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#2C2C31",
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C31",
  },
  metricLabel: { fontSize: 14, lineHeight: 21, color: "#A1A1AA", marginBottom: 5 },
  metricValue: {
    color: "#F5F5F7",
    fontSize: 19,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
    fontVariant: ["tabular-nums"],
  },
  exerciseRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  exerciseName: {
    color: "#ff5967",
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
    lineHeight: 23,
  },
  exerciseImage: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#fff",
    resizeMode: "contain",
  },
  valueRowExercises: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 46,
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C31",
  },
  column: { fontSize: 12, color: "#A1A1AA", textAlign: "center", fontWeight: "500", flex: 1 },
  setColumn: {
    fontSize: 12,
    color: "#A1A1AA",
    textAlign: "center",
    fontWeight: "500",
    width: 44,
  },
  previousColumn: {
    fontSize: 12,
    color: "#A1A1AA",
    textAlign: "center",
    fontWeight: "500",
    width: 90,
  },
  setNumber: {
    fontSize: 16,
    color: "#F5F5F7",
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    width: 44,
    fontWeight: "700",
  },
  previous: {
    fontSize: 15,
    color: "#c1c1c8",
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    width: 90,
  },
  valueRowExerciseText: {
    fontSize: 16,
    color: "#F5F5F7",
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    flex: 1,
  },
  setList: { width: "100%" },
});