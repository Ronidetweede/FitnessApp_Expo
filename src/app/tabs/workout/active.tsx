// Maak een flatlist header en een flatlist voor de reps enzo.
// Stack voor oefening

import { ThemedView } from "@/components/themed-view";
import { integrateWithRouter, router, Stack, useLocalSearchParams } from "expo-router";
import { Host, Text as SwiftText } from '@expo/ui/swift-ui';
import { ScrollView, View, Image, Text, Pressable, StyleSheet, FlatList, TextInput, Alert } from "react-native";
import { font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { useContext, useState } from "react";
import { WorkoutContext } from "@/context/WorkoutContext";
import type {  ActiveExercise, ActiveSet } from "@/types/types";



const ExcerciseBoxComponent = ({excerciseGet} : {excerciseGet : ActiveExercise}) => {
  
  const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";
  
  const {addSetToExercise} = useContext(WorkoutContext);

  return(
    <View style={styles.cardLined}>
      <View style={styles.valueRow}>
        <Image source={{uri: baseUrl + excerciseGet.image}} style={{width:30, height:30}}></Image>
        <Text style={styles.bigText}>{excerciseGet.name}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text>SET</Text>
        <Text>PREVIOUS</Text>
        <Text>KG</Text>
        <Text>REPS</Text>
        <Text>X</Text>
      </View>
      <FlatList 
        data={excerciseGet.sets}
        renderItem={({item, index}) => <ExcerciseAmountComponent index={index} set={item} excerciseId={excerciseGet.exercise_id}/>}
      />
        <Pressable style={{padding: 8, borderWidth: 1 , borderColor: "#000000"}} onPress={() => addSetToExercise(excerciseGet.sets[0], excerciseGet.exercise_id)}><Text>Add Set</Text></Pressable>
    </View>
)
}

const ExcerciseAmountComponent = ({set , index, excerciseId} : {excerciseId: string, set: ActiveSet, index: number}) => {

  const {deleteSet, updateReps, updateWeight, finishWorkout} = useContext(WorkoutContext);

  return(
    <View style={styles.valueRowExcercises}>
      <Text>{index + 1}</Text>
      <Text>{set.reps ?? 0}x{set.weight ?? 0}</Text>
      <TextInput keyboardType="number-pad" selectTextOnFocus={true} onChangeText={(text) => (updateWeight(index, excerciseId, Number(text)))}value={String(set.weight)} style={styles.textInputExercise} placeholder={(set.reps).toString()} placeholderTextColor={"#000000"}></TextInput>
      <TextInput keyboardType="number-pad" selectTextOnFocus={true} onChangeText={(text) => (updateReps(index, excerciseId, Number(text)))} value={String(set.reps)}  style={styles.textInputExercise} placeholder={(set.weight).toString()} placeholderTextColor={"#000000"}></TextInput>
      <Pressable onPress={() => deleteSet(index, excerciseId)} style={{padding: 8, borderWidth: 1 , borderColor: "#000000"}}><Text>X</Text></Pressable>
    </View>
  )
}

const ActiveWorkout = () => {


  
  let totalWeight : number = 0;

  const {activeWorkout, updateName, cancelWorkout, finishWorkout} = useContext(WorkoutContext);

  activeWorkout?.exercises.forEach((exer) => {
    exer.sets.forEach((set) => {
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
          finishWorkout();
          router.back();
        },
      },
    ]
  );
};


  return (
    
  <ThemedView style={styles.main}>
  <Stack.Screen
      options={{ title: "Oefening details" }}
    />
    <ScrollView contentContainerStyle={styles.content}>
      
        <View>
          <Text>Tap to edit</Text>
          <TextInput value={activeWorkout?.name} style={styles.greeting} onChangeText={updateName}></TextInput>
        </View>
        <View style={styles.fadedBackGround}>
          <View >
            <Text>Verstreken tijd</Text>
    <Host matchContents>

      <SwiftText modifiers={[font({ size: 22, weight: 'bold', }), foregroundStyle('black')]}
        date={startTime}
        dateStyle="timer"></SwiftText>
        </Host>
        </View>

          <View>
            <Text>Totaal volume</Text>
            <Text style={styles.bigText}>{totalWeight} kg</Text>
          </View>
        </View>

      <FlatList data={activeWorkout?.exercises} renderItem={({item}) => 
      <ExcerciseBoxComponent excerciseGet={item}/>
        }>
        
      </FlatList>


        <Pressable style={styles.buttonLined} onPress={() => router.push("/tabs/workout/search_exer")}>
          <Text style={styles.buttonLinedText}>+ Oefening toevoegen</Text>
        </Pressable>

        <Pressable onPress={() => confirmWorkout()}style={styles.buttonFilled}>
          <Text style={styles.buttonText}>Bewaren</Text>
        </Pressable>        
        <Pressable style={styles.buttonLined} onPress={() => confirmCancel()}>
          <Text style={styles.buttonLinedText}>Verwijder Workout</Text>
        </Pressable>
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