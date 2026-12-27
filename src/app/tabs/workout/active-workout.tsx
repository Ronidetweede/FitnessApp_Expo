import { pageStyles } from "@/constants/pageStyles";
import { ThemedView } from "@/components/themed-view";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Host, Text as SwiftText } from '@expo/ui/swift-ui';
import { ScrollView, View, Image, Text, Pressable, StyleSheet, FlatList, TextInput, Alert } from "react-native";
import { font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { act, useContext, useState } from "react";
import { WorkoutContext } from "@/context/WorkoutContext";
import type {  ActiveExercise, ActiveSet } from "@/types/types";
import { DataContext } from "@/context/DataContext";

interface ExerciseSetRowProps {
  exerciseId: string,
  set: ActiveSet,
  index: number
}

const ExerciseCard = ({exercise} : {exercise : ActiveExercise}) => {
  
  const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";
  
  const {addSetToExercise, deleteExercise} = useContext(WorkoutContext);
  const {weightUnit} = useContext(DataContext);

  return(
    <View style={styles.cardLined}>
      <View style={styles.exerciseRow}>
        <Image source={{uri: baseUrl + exercise.image}} style={styles.exerciseImage}></Image>
        <Text style={styles.exerciseName}>{exercise.name}</Text>
      <Pressable onPress={() => deleteExercise(exercise.exercise_id)} style={styles.removeButton}><Text style={styles.removeText}>X</Text></Pressable>

      </View>
      <View style={styles.valueRow}>
        <Text style={styles.setColumn}>SET</Text>
        <Text style={styles.previousColumn}>PREVIOUS</Text>
        <Text style={styles.column}>{weightUnit === "kg" ? "KG" : "LBS" }</Text>
        <Text style={styles.column}>REPS</Text>
        <Text style={styles.removeColumn}>X</Text>
      </View>
      {exercise.sets.map((set, index) => (
        <ExerciseSetRow
          key={set.setNumber}
          index={index}
          set={set}
          exerciseId={exercise.exercise_id}
        />
      ))}
        <Pressable style={styles.addSet} onPress={() => addSetToExercise(exercise.sets[0], exercise.exercise_id)}><Text style={styles.addSetText}>Add Set</Text></Pressable>
    </View>
)
}

const ExerciseSetRow = ({set , index, exerciseId} : ExerciseSetRowProps) => {

  const {deleteSet, updateReps, updateWeight, finishWorkout} = useContext(WorkoutContext);

  return(
    <View style={styles.valueRowExercises}>
      <Text style={styles.setNumber}>{index + 1}</Text>
      <Text style={styles.previous}>{set.reps ?? 0}x{set.weight ?? 0}</Text>
      <TextInput keyboardType="number-pad" selectTextOnFocus={true} onChangeText={(text) => (updateWeight(index, exerciseId, Number(text)))}value={String(set.weight)} style={styles.textInputExercise} placeholder={(set.reps).toString()} placeholderTextColor="#A1A1AA"></TextInput>
      <TextInput keyboardType="number-pad" selectTextOnFocus={true} onChangeText={(text) => (updateReps(index, exerciseId, Number(text)))} value={String(set.reps)}  style={styles.textInputExercise} placeholder={(set.weight).toString()} placeholderTextColor="#A1A1AA"></TextInput>
      <Pressable onPress={() => deleteSet(index, exerciseId)} style={styles.removeButton}><Text style={styles.removeText}>X</Text></Pressable>
    </View>
  )
}

const ActiveWorkout = () => {
  
  let totalWeight : number = 0;

  const [error, setError ] = useState("");

  const {activeWorkout, updateName, cancelWorkout, finishWorkout} = useContext(WorkoutContext);
  const {weightUnit} = useContext(DataContext);

  activeWorkout?.exercises.forEach((exercise) => {
    exercise.sets.forEach((set) => {
      totalWeight += set.weight * set.reps;
    })
  })
  
  const { id } = useLocalSearchParams<{ id: string }>();
  const [startTime] = useState(() => new Date());

  const confirmCancel = () => {
  Alert.alert(
    "Workout annuleren?",
    "Je verliest alle gegevens van deze training.",
    [
      {
        text: "Nee",
        style: "cancel",
      },
      {
        text: "Ja, annuleren",
        style: "destructive",
        onPress: () => {
          cancelWorkout();
          router.back();
        },
      },
    ]
  );
};

  const confirmWorkout = () => {
  Alert.alert(
    "Workout bevestigen?",
    "De workout eindigt en wordt opgeslagen.",
    [
      {
        text: "Nee",
        style: "cancel",
      },
      {
        text: "Ja, bevestigen",
        style: "default",
        onPress: () => {
          if (activeWorkout?.name === "") {
            setError("Workout needs a valid name to be saved");
          }else{
            finishWorkout();
            router.back();

          }
        },
      },
    ]
  );
};


  return (
    
  <ThemedView style={[pageStyles.screen, pageStyles.detail]}>
  <Stack.Screen
      options={{ title: "Oefening details" }}
    />
    <ScrollView style={styles.summary} contentContainerStyle={styles.summaryContent}>
        {error ? <Text style={{color:"#ff6975"}}>{error}</Text> : null}
        <View>
          <Text style={styles.metricLabel}>Tap to edit</Text>
          <TextInput value={activeWorkout?.name} placeholder="Workout Title" placeholderTextColor="#A1A1AA" style={[pageStyles.detailTitle, styles.nameInput]} onChangeText={(text) => {updateName(text); if(text){setError("")}}}></TextInput>
        </View>
        <View style={styles.fadedBackGround}>
          <View >
            <Text style={styles.metricLabel}>Verstreken tijd</Text>
    <Host matchContents>

      <SwiftText modifiers={[font({ size: 22, weight: 'bold', }), foregroundStyle('#ff7884')]}
        date={startTime}
        dateStyle="timer"></SwiftText>
        </Host>
        </View>

          <View>
            <Text style={styles.metricLabel}>Totaal volume</Text>
            <Text style={styles.metricValue}>{totalWeight} {weightUnit === "kg" ? "KG" : "LBS" }</Text>
          </View>
        </View>
    </ScrollView>

    <FlatList
      style={styles.exerciseList}
      contentContainerStyle={styles.listContent}
      keyboardShouldPersistTaps="handled"
      data={activeWorkout?.exercises}
      keyExtractor={(item) => item.exercise_id}
      renderItem={({item}) => <ExerciseCard exercise={item} />}
      ListFooterComponent={
        <View style={styles.actions}>
          <Pressable style={styles.buttonLined} onPress={() => router.push("/tabs/workout/search-exercises")}>
            <Text style={styles.buttonLinedText}>+ Oefening toevoegen</Text>
          </Pressable>
          <Pressable onPress={() => confirmWorkout()}style={styles.buttonFilled}>
            <Text style={styles.buttonText}>Bewaren</Text>
          </Pressable>
          <Pressable style={styles.deleteButton} onPress={() => confirmCancel()}>
            <Text style={styles.deleteLabel}>Verwijder Workout</Text>
          </Pressable>
        </View>
      }
    />
    </ThemedView>
  );
}


export default ActiveWorkout;



const styles = StyleSheet.create({
  nameInput: { minHeight: 44, paddingVertical: 7, paddingHorizontal: 0 },
  valueRow: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 28 },
  summary: { flexGrow: 0, maxHeight: "45%" },
  summaryContent: { gap: 12, paddingBottom: 16 },
  exerciseList: { flex: 1 },
  listContent: { paddingBottom: pageStyles.content.paddingBottom },
  actions: { gap: 12 },
  cardLined: { marginBottom: 20 },
  buttonFilled: {
    width: "100%",
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: "#ff2335",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#060606",
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: "100%",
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
    paddingVertical: 3,
  },
  column: { fontSize: 12, color: "#A1A1AA", textAlign: "center", fontWeight: "500", flex: 1 },
  setColumn: {
    fontSize: 12,
    color: "#A1A1AA",
    textAlign: "center",
    fontWeight: "500",
    width: 34,
  },
  previousColumn: {
    fontSize: 12,
    color: "#A1A1AA",
    textAlign: "center",
    fontWeight: "500",
    width: 74,
  },
  setNumber: {
    fontSize: 16,
    color: "#F5F5F7",
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    width: 34,
    fontWeight: "700",
  },
  previous: {
    fontSize: 14,
    color: "#c1c1c8",
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    width: 74,
  },
  textInputExercise: {
    fontSize: 16,
    color: "#F5F5F7",
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    flex: 1,
    minHeight: 44,
    borderRadius: 9,
    paddingHorizontal: 2,
    paddingVertical: 6,
    backgroundColor: "#303034",
    fontWeight: "600",
  },
  removeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#261114",
  },
  removeText: { fontSize: 15, color: "#ff6673", fontWeight: "600" },
  addSet: {
    width: "100%",
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: "#222225",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  addSetText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#F5F5F7",
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: "100%",
  },
  buttonLined: {
    width: "100%",
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: "#222225",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonLinedText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#ff5967",
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: "100%",
  },
  deleteButton: {
    width: "100%",
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteLabel: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#ff6673",
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: "100%",
  },
  removeColumn: {
    fontSize: 12,
    color: "#A1A1AA",
    textAlign: "center",
    fontWeight: "500",
    width: 44,
  },
});