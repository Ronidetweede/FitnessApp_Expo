import { ThemedView } from "@/components/themed-view";
import { DataContext } from "@/context/DataContext";
import { router, Stack, useFocusEffect } from "expo-router";
import { useCallback, useContext } from "react";
import { WorkoutContext } from "@/context/WorkoutContext";

import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

// Vragen - Hoe zorg ik ervoor dat wanner ik op bewerken klik de pagina bewerkt wordt en wnr ik op start druk dat het

const Workout = () => {

  

  const {activeWorkout, startEmptyWorkout, cancelWorkout} = useContext(WorkoutContext);
  const {routines, loading, error} = useContext(DataContext);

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
        },},]);};




  return (
    <ThemedView style={styles.main}>
      <ScrollView contentContainerStyle={styles.content}>
        <View>
          <Text style={styles.greeting}>Workout</Text>
          <Text style={styles.textSmall}>
            Je vaste trainingen, klaar om te starten
          </Text>
        </View>
        <Text>{routines.length} Opgeslagen Routines</Text>
          <Pressable style={!activeWorkout ? styles.buttonFilled : {display:"none"}}>
          <Text style={styles.buttonText} onPress={() => {startEmptyWorkout(); router.push("/tabs/workout/active")}}>Start Empty Workout</Text>
          </Pressable>


      {routines.map((el) => (
        <View key={el.id} style={styles.cardLined}>
          <View style={styles.valueRow}>
            <Text style={styles.bigText}>{el.name}</Text>
            <View style={styles.valueRow}></View>
              <Image
                source={require("@/assets/images/pencil.png")}
                style={styles.image}
              ></Image>
              <Text style={styles.textSmall}>Bewerken</Text>
              
          </View>
          <View style={styles.valueCol}>
            <Text style={styles.text}>{el.routine_excercises.length} Oefeningen</Text>
            {/* Hier kunnen de eerste 3 oefeningen in komen */}
          </View>
          <Pressable style={styles.buttonFilled}>
            <Text style={styles.buttonText}>Start Workout</Text>
          </Pressable>

        </View>
        
      ))}
        {/* Voorbeeld routine */}
        {/* <View style={styles.cardLined}>
          <View style={styles.valueRow}>
            <Text style={styles.bigText}>Push Day</Text>
            <View style={styles.valueRow}>
              <Image
                source={require("@/assets/images/pencil.png")}
                style={styles.image}
              ></Image>
              <Text style={styles.textSmall}>Bewerken</Text>
            </View>
          </View>
          <View style={styles.valueCol}>
            <Text style={styles.text}>3 Oefeningen</Text>
            <Text style={styles.textSmall}>
              Bench press - Shoulder press - Tricep pushdown
            </Text>
          </View>
          <Pressable style={styles.buttonFilled}>
            <Text style={styles.buttonText}>Start Workout</Text>
          </Pressable>
        </View> */}

        

      </ScrollView>
      <Pressable onPress={() => router.push("/tabs/workout/active")}>
      <View style={activeWorkout ? styles.currentWorkout : {display:"none"}}>
          <Pressable onPress={() => router.push("/tabs/workout/active")}><Text style={{color:"#000000",backgroundColor:"#d3d3d3", padding: 10, borderRadius:24}}>^</Text></Pressable>
          <View style={styles.statusOuter}><View style={styles.statusInner} /></View>
          <View>
          <Text>Current Workout</Text>
          <Text style={{alignSelf:"center", color:"#a4a4a4"}}>{activeWorkout?.name}FAF</Text>

          </View>
          <Pressable onPress={() => confirmCancel()}><Text style={{color:"#ff2828", backgroundColor:"#d3d3d3", padding: 10, borderRadius:24}}>X</Text></Pressable>
      </View>
      </Pressable>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  currentWorkout: {
    display:"flex", flexDirection:"row",justifyContent:"center", gap:20,
    backgroundColor:"#F8F8F8", borderRadius: 20, marginBottom:100, padding:20, alignSelf:"center"},
    statusOuter: {
  width: 18,
  height: 18,
  borderRadius: 9,
  backgroundColor: "rgba(76, 195, 32, 0.2)",
  justifyContent: "center",
  alignItems: "center",
},
statusInner: {
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: "#4CC320",
},
  main: {
    paddingLeft: 16,
    paddingRight: 16,
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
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
    width: 110,
    height: 36,
    backgroundColor: "#171717",
    borderRadius: 8,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    alignContent: "center",
  },
  buttonText: { color: "#ffffff", fontSize: 12, fontWeight: "semibold" },

  textSmall: { fontSize: 12 },
  cardTitle: { fontSize: 18, fontWeight: "600", color: "#000" },
  bigText: { fontSize: 22, fontWeight: "bold", color: "#000" },
  text: { color: "#333" },
});

export default Workout;
