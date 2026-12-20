import { ThemedView } from "@/components/themed-view";
import { DataContext } from "@/context/DataContext";
import { router, Stack, useFocusEffect } from "expo-router";
import { useCallback, useContext } from "react";
import { WorkoutContext } from "@/context/WorkoutContext";

import {
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { colorInvert } from "@expo/ui/swift-ui/modifiers";
import { RoutineContext } from "@/context/RoutineContext";
import { ActiveRoutine, ActiveRoutineExercise, ActiveRoutineSet, Exercise } from "@/types/types";


const ExcerciseBoxComponent = ({excercise} : {excercise: ActiveRoutineExercise}) => {
  
    const {addSetToExercise} = useContext(RoutineContext);
    const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";

  return(
    <View style={styles.cardLined}>
      <View style={styles.exerciseRow}>
        <Image source={{uri: baseUrl + excercise.image}} style={{width:30, height:30}}></Image>
        <Text style={styles.bigText}>{excercise.name}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.valueRowExerciseText}>SET</Text>
        <Text style={styles.valueRowExerciseText}>KG</Text>
        <Text style={styles.valueRowExerciseText}>REPS</Text>
        <Text style={styles.valueRowExerciseText}>X</Text>
      </View>
      <FlatList 
        style={{gap:20}}
        data={excercise.sets}
        renderItem={({item, index}) => <ExcerciseAmountComponent index={index} set={item} excerciseId={excercise.exercise_id}/>}
      />
        <Pressable onPress={() => addSetToExercise(excercise.exercise_id)}>
        <Text>+ Add Set</Text>
      </Pressable>
    </View>
)
}

const ExcerciseAmountComponent = ({set , index, excerciseId} : {excerciseId: string, set: ActiveRoutineSet, index: number}) => {

    //   const {updateWeight, updateReps} = useContext(RoutineContext);
        const {deleteSet} = useContext(RoutineContext);

  return(
    <View style={styles.valueRowExcercises}>
        <Text style={styles.valueRowExerciseText}>{index + 1}</Text>
        <TextInput keyboardType="number-pad" placeholder="0" style={styles.valueRowInput}>{set.weight}</TextInput>
        <TextInput keyboardType="number-pad" placeholder="0" style={styles.valueRowInput}>{set.reps}</TextInput>
        <Pressable onPress={() => deleteSet(index, excerciseId)} style={{padding: 8, borderWidth: 1 , borderColor: "#000000"}}><Text>X</Text></Pressable>
    </View>
  )
}



const Routine = () => {

  const {activeRoutine, updateName, cancelRoutine, finishRoutine} = useContext(RoutineContext);

    const confirmCancel = () => {
  Alert.alert(
    "Routine annuleren?",
    "Je verliest alle gegevens van deze routine.",
    [
      {
        text: "Nee",
        style: "cancel",
      },
      {
        text: "Ja, annuleren",
        style: "destructive",
        onPress: () => {
          cancelRoutine();
          router.back();
        },},]);};

    const confirmRoutine = () => {
  Alert.alert(
    "Routine bevestigen?",
    "De routine eindigt en wordt opgeslagen.",
    [
      {
        text: "Nee",
        style: "cancel",
      },
      {
        text: "Ja, bevestigen",
        style: "default",
        onPress: () => {
          finishRoutine();
          router.back();
        },
      },
    ]
  );
};

  return (
    <ThemedView style={styles.main}>
        <View style={styles.rowSpreadPage}>
        <Pressable onPress={() => confirmCancel()} style= {styles.cancelButton}><Text style={{color:"#FFFFFF"}}>Cancel</Text></Pressable>
        <Text>Create Routine</Text>
        <Pressable onPress={() => confirmRoutine()} style={styles.saveButton}><Text style={{color:"#FFFFFF"}}>Save</Text></Pressable>
        </View>
      <ScrollView contentContainerStyle={styles.content}>
        
        <TextInput value={activeRoutine?.name} placeholder="Routine Title" placeholderTextColor="#a6a6a6" style={styles.routineTitle} 
            onChangeText={updateName}
        />
        
        <FlatList 
            data={activeRoutine?.exercises} 
            keyExtractor={(item) => item.exercise_id}
            renderItem={({item}) => 
                <ExcerciseBoxComponent excercise={item}/>}
            ListFooterComponent={
                <Pressable onPress={() => router.push("/tabs/workout/search_exer")}>
                <Text>+ Oefening toevoegen</Text>
                </Pressable>
                
            }
        />





      </ScrollView>

    </ThemedView>
  );
};

const styles = StyleSheet.create({
    routineTitle : {borderBottomColor:"#cfcfcf", borderBottomWidth:1, paddingBottom: 16, fontSize:20, fontWeight:"700", color:"#000000"},
    rowSpreadPage: {display: "flex", flexDirection:"row", justifyContent:"space-between", alignItems:"center", padding: 10},
    cancelButton: {padding: 10, backgroundColor:"#919191", borderRadius:16},
    saveButton: {padding: 10, backgroundColor:"#f30606", borderRadius:16},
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
    margin:"auto",
    textAlign:"center",
    
  },
  valueRowInput: {
    borderWidth:1,
    borderColor:"#000000",
    width:70,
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

export default Routine;