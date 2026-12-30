import { pageStyles } from "@/constants/pageStyles";
import { ThemedView } from "@/components/themed-view";
import { Host, Text as SwiftText } from "@expo/ui/swift-ui";
import { font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { DataContext } from "@/context/DataContext";
import { router } from "expo-router";
import { useContext } from "react";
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
import { RoutineContext } from "@/context/RoutineContext";

const Workout = () => {

  const {activeWorkout, startEmptyWorkout, cancelWorkout, startRoutine} = useContext(WorkoutContext);
  const {routines} = useContext(DataContext);
  const {startEmptyRoutine, deleteRoutine} = useContext(RoutineContext);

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
    <ThemedView style={[pageStyles.screen, pageStyles.tab]}>
      <ScrollView contentContainerStyle={pageStyles.content}>
        <View style={pageStyles.header}>
          <Text style={pageStyles.title}>Workout</Text>
          <Text style={pageStyles.subtitle}>
            Je vaste trainingen, klaar om te starten
          </Text>
        </View>
          <Pressable style={!activeWorkout ? styles.action : { display: "none" }}>
          <Text style={styles.actionText} onPress={() => {startEmptyWorkout(); router.push("/tabs/workout/active-workout")}}>Start Empty Workout</Text>
          </Pressable>
        <Text style={styles.sectionTitle}>{routines.length} Opgeslagen Routines</Text>
          <Pressable style={styles.action}>
            <Text style={styles.actionText} onPress={() => {startEmptyRoutine(); router.push("/tabs/workout/create-routine")}}>New Routine</Text>
          </Pressable>

      {routines.map((item) => (
        <View key={item.id} style={styles.cardLined}>
            <View style={styles.valueRow}>
                <Text style={styles.bigText}>{item.name}</Text>
                <Pressable onPress={() => deleteRoutine(item.id)} style={styles.removeButton}><Text style={styles.removeText}>X</Text></Pressable>
                
            </View>

            <View style={styles.valueCol}>
                <Text style={styles.text}>
                    {item.routine_exercises?.length ?? 0} Oefeningen
                </Text>
            </View>

            <Pressable
                onPress={() => {
                    startRoutine(item);
                    router.push("/tabs/workout/active-workout");
                }}
                style={styles.buttonFilled}
            >
                <Text style={styles.buttonText}>Start Workout</Text>
            </Pressable>
        </View>
))}

      </ScrollView>
      <Pressable onPress={() => router.push("/tabs/workout/active-workout")}>
      <View style={activeWorkout ? styles.currentWorkout : { display: "none" }}>
          <Pressable onPress={() => router.push("/tabs/workout/active-workout")}><Text style={styles.expand}>^</Text></Pressable>
          <View style={styles.statusOuter}><View style={styles.statusInner} /></View>
          <View style={styles.workoutInfo}>
          <Text style={styles.workoutLabel}>Current Workout</Text>
          <Text style={styles.workoutName}>{activeWorkout?.name}</Text>
            <Host matchContents>
             <SwiftText
                modifiers={[
                  font({ size: 16, weight: "bold" }),
                   foregroundStyle("#ff7884")
                ]}
               date={activeWorkout?.started_at}
               dateStyle="timer"
               />
          </Host>

          </View>
          <Pressable onPress={() => confirmCancel()}><Text style={styles.cancel}>X</Text></Pressable>
      </View>
      </Pressable>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
    removeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#261114",
  },
  removeText: { fontSize: 15, color: "#ff6673", fontWeight: "600" },
  bigText: {
    color: "#F5F5F7",
    fontSize: 19,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
  },
  text: { fontSize: 16, lineHeight: 21, color: "#A1A1AA" },
  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    justifyContent: "space-between",
  },
  valueCol: { flexShrink: 1, gap: 4 },
  cardLined: {
    backgroundColor: "#222225",
    borderRadius: 12,
    padding: 16,
    gap: 5,
    marginBottom: 16,
  },
  buttonFilled: {
    width: "100%",
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: "#ff2335",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 11,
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
  action: {
    width: "100%",
    minHeight: 50,
    borderRadius: 10,
    backgroundColor: "#222225",
    justifyContent: "center",
    alignItems: "center",
  },
  actionText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "left",
    color: "#F5F5F7",
    paddingVertical: 15,
    paddingHorizontal: 18,
    width: "100%",
  },
  sectionTitle: {
    color: "#F5F5F7",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
    marginTop: 5,
  },
  currentWorkout: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    borderRadius: 34,
    backgroundColor: "#222225",
    borderWidth: 1,
    borderColor: "#2C2C31",
    padding: 8,
    marginHorizontal: -4,
    marginBottom: 86,
  },
  expand: {
    width: 46,
    minHeight: 46,
    borderRadius: 23,
    overflow: "hidden",
    textAlign: "center",
    lineHeight: 46,
    backgroundColor: "#303034",
    fontSize: 24,
    color: "#F5F5F7",
    fontWeight: "600",
    paddingTop: 4,
  },
  cancel: {
    width: 46,
    minHeight: 46,
    borderRadius: 23,
    overflow: "hidden",
    textAlign: "center",
    lineHeight: 46,
    backgroundColor: "#303034",
    fontSize: 17,
    fontWeight: "500",
    color: "#ff5967",
  },
  statusOuter: { width: 10, height: 10, justifyContent: "center", alignItems: "center" },
  statusInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#5ac83a" },
  workoutInfo: { flex: 1, gap: 2 },
  workoutLabel: {
    color: "#F5F5F7",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
  },
  workoutName: { fontSize: 14, lineHeight: 21, color: "#A1A1AA" },
});

export default Workout;
