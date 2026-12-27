import { ThemedView } from "@/components/themed-view";
import { View, Image, Text, Pressable, StyleSheet, FlatList, TextInput } from "react-native";
import exercisesData  from "@/Data/exercises.json";
import { useContext, useState } from "react";
import type { Exercise } from "@/types/types";
import { WorkoutContext } from "@/context/WorkoutContext";
import { router } from "expo-router";
import { RoutineContext } from "@/context/RoutineContext";

const SearchExercises = () => {

  const exercises = exercisesData as Exercise[];
  
  const [search, setSearch] = useState("");
  const filteredExercises = exercises.filter((exercise ) => exercise.name.toLowerCase().includes(search?.toLowerCase())).slice(0,20);

  const {addExercise, activeWorkout} = useContext(WorkoutContext);
  const {activeRoutine, addExerciseToRoutine} = useContext(RoutineContext);

  const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";

  const addExerciseToPage = (exercise : Exercise) => {
    if (activeRoutine) {
      addExerciseToRoutine(exercise)
      router.back();
    }
    else {
      addExercise(exercise);
      router.back();
}}
  
return<>
    <ThemedView style={styles.main}>

        <TextInput placeholder="ex. Bench Press..." placeholderTextColor={"#A1A1AA"} style={styles.textInput} onChangeText={setSearch} value={search}></TextInput>
        <FlatList
          style={styles.list}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.results} data={filteredExercises}
          keyExtractor={(item) => item.id}
          renderItem={({item}) => 
        <View style={[styles.exerciseItem]}>
          <Pressable onPress={() => router.push({ pathname: "/tabs/workout/exercise-details", params: {id: item.id}})}>
          <Image source={{uri : baseUrl + item.image}} style={styles.thumbnail}></Image>
          </Pressable>
          <Text style={styles.itemName}>{item.name}</Text>
          <Pressable onPress={() => addExerciseToPage(item)} style={styles.addButton}><Text style={styles.addLabel}>Add Excercise</Text></Pressable>
        </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>Geen oefeningen gevonden</Text>}
        >

        </FlatList>

    </ThemedView>

    </>
}

export default SearchExercises;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    backgroundColor: "#141416",
    paddingHorizontal: 16,
    paddingTop: 64,
    gap: 12,
  },
  empty: {
    fontSize: 15,
    lineHeight: 21,
    color: "#A1A1AA",
    textAlign: "center",
    paddingVertical: 30,
  },
  textInput: {
    backgroundColor: "#303034",
    color: "#F5F5F7",
    fontSize: 16,
    paddingHorizontal: 16,
    minHeight: 48,
    borderRadius: 24,
  },
  list: { flex: 1 },
  results: { paddingBottom: 110 },
  exerciseItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C31",
    paddingVertical: 13,
  },
  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#fff",
    resizeMode: "contain",
  },
  itemName: { fontSize: 16, lineHeight: 23, color: "#F5F5F7", flex: 1, fontWeight: "500" },
  addButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#222225",
    borderRadius: 22,
    minHeight: 44,
    maxWidth: "38%",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  addLabel: { fontSize: 14, fontWeight: "600", textAlign: "center", color: "#ff6875" },
});