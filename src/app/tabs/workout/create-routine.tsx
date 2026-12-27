import { ThemedView } from "@/components/themed-view";
import { router } from "expo-router";
import {  useContext } from "react";

import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { RoutineContext } from "@/context/RoutineContext";
import { ActiveRoutineExercise, ActiveRoutineSet } from "@/types/types";

interface ExerciseSetRowProps {
  exerciseId: string,
  set: ActiveRoutineSet,
  index: number
}

const ExerciseCard = ({exercise} : {exercise: ActiveRoutineExercise}) => {
  
    const {addSetToExercise, deleteExercise} = useContext(RoutineContext);
    const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";

  return(
    <View style={styles.cardLined}>
      <View style={styles.exerciseRow}>
        <Image source={{uri: baseUrl + exercise.image}} style={styles.exerciseImage}></Image>
        <Text style={styles.exerciseName}>{exercise.name}</Text>
        <Pressable onPress={() => deleteExercise(exercise.exercise_id)} style={styles.removeButton}><Text style={styles.removeText}>X</Text></Pressable>
        
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.setColumn}>SET</Text>
        <Text style={styles.column}>KG</Text>
        <Text style={styles.column}>REPS</Text>
        <Text style={styles.setColumn}>X</Text>
      </View>
      {exercise.sets.map((el, index) => 
        <ExerciseSetRow key={index} index={index} set={el} exerciseId={exercise.exercise_id} />
      )}
        <Pressable onPress={() => addSetToExercise(exercise.exercise_id)}>
        <Text style={styles.setAction}>+ Add Set</Text>
      </Pressable>
    </View>
)
}

const ExerciseSetRow = ({set , index, exerciseId} : ExerciseSetRowProps ) => {

  const {deleteSet} = useContext(RoutineContext);

  return(
    <View style={styles.valueRowExercises}>
        <Text style={styles.setNumber}>{index + 1}</Text>
        <TextInput keyboardType="number-pad" placeholder="0" placeholderTextColor="#A1A1AA" style={styles.valueRowInput}>{set.weight}</TextInput>
        <TextInput keyboardType="number-pad" placeholder="0" placeholderTextColor="#A1A1AA" style={styles.valueRowInput}>{set.reps}</TextInput>
        <Pressable onPress={() => deleteSet(index, exerciseId)} style={styles.removeButton}><Text style={styles.removeText}>X</Text></Pressable>
    </View>
  )
}

const CreateRoutine = () => {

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
        <Pressable onPress={() => confirmCancel()} style= {styles.cancelButton}><Text style={{color:"#F5F5F7"}}>Cancel</Text></Pressable>
        <Text style={styles.modalTitle}>Create Routine</Text>
        <Pressable onPress={() => confirmRoutine()} style={styles.saveButton}><Text style={{color:"#09090a", fontWeight: "700"}}>Save</Text></Pressable>
        </View>
        <TextInput value={activeRoutine?.name} placeholder="Routine Title" placeholderTextColor="#A1A1AA" style={styles.routineTitle} 
            onChangeText={updateName}
        />
        <FlatList
            style={styles.list}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.listContent}
            data={activeRoutine?.exercises} 
            keyExtractor={(item) => item.exercise_id}
            renderItem={({item}) => 
                <ExerciseCard exercise={item}/>}
            ListFooterComponent={
                <Pressable onPress={() => router.push("/tabs/workout/search-exercises")}>
                <Text style={styles.exerciseAction}>+ Oefening toevoegen</Text>
                </Pressable>
                
            }
        />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    backgroundColor: "#141416",
    paddingHorizontal: 16,
    paddingTop: 64,
  },
  list: { flex: 1 },
  listContent: { paddingBottom: 110 },
  valueRow: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 28 },
  cardLined: { marginBottom: 22, paddingTop: 4 },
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
    width: 44,
  },
  setNumber: {
    fontSize: 16,
    color: "#F5F5F7",
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    width: 44,
    fontWeight: "700",
  },
  valueRowInput: {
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
  setList: { width: "100%" },
  rowSpreadPage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "space-between",
    paddingBottom: 8,
  },
  modalTitle: {
    color: "#F5F5F7",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
    textAlign: "center",
  },
  cancelButton: {
    minHeight: 44,
    minWidth: 74,
    paddingHorizontal: 10,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#222225",
  },
  saveButton: {
    minHeight: 44,
    minWidth: 74,
    paddingHorizontal: 10,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ff2335",
  },
  routineTitle: {
    color: "#F5F5F7",
    fontSize: 23,
    fontWeight: "700",
    letterSpacing: -0.6,
    marginTop: 6,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C31",
    paddingVertical: 14,
  },
  setAction: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#F5F5F7",
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: "100%",
    backgroundColor: "#222225",
    marginTop: 10,
    borderRadius: 10,
    overflow: "hidden",
  },
  exerciseAction: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#060606",
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: "100%",
    backgroundColor: "#ff2335",
    borderRadius: 10,
    overflow: "hidden",
  },
});

export default CreateRoutine;