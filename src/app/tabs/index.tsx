import { pageStyles } from "@/constants/pageStyles";
import { ThemedView } from "@/components/themed-view";
import { AuthContext } from "@/context/AuthContext";
import { DataContext } from "@/context/DataContext";
import { Workout } from "@/types/types";
import { useContext } from "react";
import { View , Text, StyleSheet, ScrollView, Image, FlatList, Pressable} from "react-native";
import { StepContext } from "@/context/StepsContext";
import { router } from "expo-router";

const Home = () => {

  const { workouts, weightUnit, getMonthlyWorkoutTime, getMonthlyWorkouts , displayWeight} = useContext(DataContext);
  const {steps, stepGoal, stepPercentage, remainingSteps} = useContext(StepContext);
  
  const recentWorkouts : Workout[] = workouts.slice(0,3);
  const monthWorkouts = getMonthlyWorkouts();
  
  const {session} = useContext(AuthContext)

  const user = session?.user;

  const today = new Date();

  const totalTime = getMonthlyWorkoutTime();

  const hours = Math.floor(totalTime / 3600000);
  const minutes = Math.floor((totalTime / 60000) % 60);

  const getTotalWeightWorkout = (workout: Workout) => {
    let totalWeight = 0;

    workout.workout_sets?.forEach((set) => {
      totalWeight += set.weight_kg * set.reps
    });

    return totalWeight;
  }

  return (
    <ThemedView style={[pageStyles.screen, pageStyles.tab]}>
      <ScrollView style={styles.overview} contentContainerStyle={styles.overviewContent} scrollEnabled={false}>
        <View style={pageStyles.header}>
          <Text style={pageStyles.title}>Hoi, {user?.email} </Text>
          <Text style={pageStyles.subtitle}>{today.toLocaleDateString("nl-Be")}</Text>
        </View>

        <View style={styles.cardcolored}>
          <Text style={styles.cardTitle}>Stappen vandaag</Text>
          <Text style={styles.steps}>{steps} / {stepGoal} stappen</Text>
          <View style={styles.valueRow}>
            <Text style={styles.text}>{stepPercentage}% van je dagdoel</Text>
            <Text style={styles.text}>Nog {remainingSteps} te gaan</Text>
          </View>
        </View>

        <View style={styles.monthRow}>
          <View style={styles.cardLined}>
            <Text style={styles.textSmall}>Workouts deze maand</Text>
            <Text style={styles.monthValue}>{monthWorkouts}</Text>
            <Text style={styles.text}>{today.toLocaleDateString("en-us", {month:"long", year:"numeric"})}</Text>
          </View>
          <View style={styles.cardLined}>
            <Text style={styles.textSmall}>Totale trainingstijd</Text>
            <Text style={styles.monthValue}>{hours}h {minutes}m</Text>
            <Text style={styles.text}>Deze maand</Text>
            </View>
        </View>
      </ScrollView>

      <FlatList
        scrollEnabled={false}
        data={recentWorkouts}
        contentContainerStyle={styles.workoutContent}
        ListHeaderComponent={
          <View style={styles.historyHeader}>
            <Text style={styles.bigText}>Recente workouts</Text>
            <Text style={styles.text}>Laatste 3</Text>
          </View>
        }
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
        <Pressable onPress={() => router.push(`/tabs/workout/${item.id}`)}>

        <View style={styles.containerWorkout}>
        <View style={styles.rowWorkout}> 
          <View style={styles.imageContainer}>
            <Image source={require('@/assets/images/dumbbell.png')} style={styles.image}></Image>
          </View>
          <View style={styles.valueCol}>
            <Text style={styles.bigText}>{item.name}</Text>
            <Text style={styles.text}>{Math.floor((new Date(item.finished_at).getTime() - new Date(item.started_at).getTime()) / 60000)} min - {displayWeight(getTotalWeightWorkout(item))} {weightUnit === "kg" ? "kg" : "lbs" } volume</Text>
          </View>
          <View style={styles.dateColumn}>
            <Text style={styles.date}>{new Date(item.finished_at).toLocaleDateString("nl-BE", {day: "numeric", month:"short"})}</Text>
          </View>
        </View>
      </View> 
        </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Je hebt nog geen workouts.</Text>}>
        </FlatList>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  date: { fontSize: 14, lineHeight: 21, color: "#A1A1AA" },
  textSmall: { fontSize: 14, lineHeight: 19, color: "#A1A1AA", flexGrow: 1 },
  bigText: {
    color: "#F5F5F7",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
  },
  text: { fontSize: 14, lineHeight: 21, color: "#A1A1AA", flexShrink: 1 },
  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  valueCol: { flex: 1, gap: 4 },
  cardcolored: { backgroundColor: "#222225", borderRadius: 12, padding: 16, gap: 8 },
  cardLined: {
    backgroundColor: "#222225",
    borderRadius: 12,
    padding: 13,
    gap: 6,
    flexGrow: 1,
    flexBasis: 136,
  },
  empty: {
    fontSize: 15,
    lineHeight: 21,
    color: "#A1A1AA",
    textAlign: "center",
    paddingVertical: 30,
  },
  cardTitle: { fontSize: 16, lineHeight: 23, color: "#F5F5F7", fontWeight: "600" },
  steps: {
    color: "#F5F5F7",
    fontSize: 25,
    fontWeight: "700",
    letterSpacing: -0.6,
    marginBottom: 0,
    fontVariant: ["tabular-nums"],
  },
  monthRow: { flexDirection: "row", alignItems: "stretch", gap: 12, flexWrap: "wrap" },
  monthValue: {
    color: "#F5F5F7",
    fontSize: 23,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
    fontVariant: ["tabular-nums"],
  },
  overview: { flexGrow: 0 },
  overviewContent: { gap: 16, paddingBottom: 16 },
  workoutContent: { paddingBottom: pageStyles.content.paddingBottom },
  historyHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    justifyContent: "space-between",
    marginHorizontal: -16,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  containerWorkout: { borderBottomWidth: 1, borderBottomColor: "#2C2C31", paddingVertical: 14 },
  rowWorkout: { flexDirection: "row", alignItems: "center", gap: 12 },
  imageContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#222225",
  },
  image: { width: 24, height: 24, tintColor: "#ff5967" },
  dateColumn: { alignSelf: "flex-start", paddingTop: 2 },
});


export default Home;
