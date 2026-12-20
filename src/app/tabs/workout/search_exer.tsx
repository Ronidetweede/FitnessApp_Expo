import { ThemedView } from "@/components/themed-view";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";
import { ScrollView, View, Image, Text, Pressable, StyleSheet, FlatList, TextInput } from "react-native";
import excercisesData  from "@/Data/exercises.json";
import { useContext, useState } from "react";
import type { Exercise } from "@/types/types";
import { WorkoutContext } from "@/context/WorkoutContext";
import { router } from "expo-router";
import { RoutineContext } from "@/context/RoutineContext";


const Search = () => {

  // Ai fix voor import
  const excercises = excercisesData as Exercise[];
  
  const [search, setSearch] = useState("");
  const filteredExcercises = excercises.filter((excercise ) => excercise.name.toLowerCase().includes(search?.toLowerCase())).slice(0,20);

  const {addExercise, activeWorkout} = useContext(WorkoutContext);
  const {activeRoutine, addExerciseToRoutine} = useContext(RoutineContext);

  const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";

  const addExerciseToPage = (exercise : Exercise) => {
    if (activeRoutine) {
      addExerciseToRoutine(exercise)
      console.log(exercise.name);
    }
    else {
      addExercise(exercise);
    }

  }
  
return<>
    <ThemedView style={[styles.main, {gap:10}]}>

        <TextInput placeholder="ex. Bench Press..." placeholderTextColor={"#b7b7b7"} style={styles.textInput} onChangeText={setSearch} value={search}></TextInput>
        <FlatList data={filteredExcercises}
          keyExtractor={(item) => item.id}
          renderItem={({item}) => 
        <View style={[styles.exerciseItem]}>
          <Pressable onPress={() => router.push({ pathname: "/tabs/workout/explanation", params: {id: item.id}})}>
          <Image source={{uri : baseUrl + item.image}} style={{width:50, height:50, borderRadius:24, borderColor:"#000000", borderWidth:1}}></Image>
          </Pressable>
          <Text>{item.name}</Text>
          <Pressable onPress={() => addExerciseToPage(item)} style={{borderWidth:1, borderColor:"#000000", padding:10}}><Text>Add Excercise</Text></Pressable>
        </View>
        }
        ListEmptyComponent={<Text>Geen oefeningen gevonden</Text>}
        >

        </FlatList>

    </ThemedView>

    </>
}

export default Search;

const styles = StyleSheet.create({

  exerciseList: {},
  exerciseItem: {height:60, borderBottomColor: "#c1c0c0", borderBottomWidth:1, display:"flex", flexDirection:"row", justifyContent:"space-between", alignItems:"center", padding:10},
  textInput:{color:"#000000", borderColor:"000000", borderWidth:1, borderRadius:8, padding:8},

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
  valueRowExcercises:{
    flexDirection: "row",
    display: "flex",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center"
    },
  valueRow: {
    flexDirection: "row",
    display: "flex",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",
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