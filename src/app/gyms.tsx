import { ThemedView } from "@/components/themed-view";
import { Stack } from "expo-router";
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

interface excercise {
  id: number;
  name: string;
  sets: excerciseSet[];
  amountSets: number;
}

interface excerciseSet {
  amountKg: number;
  reps: number;
}

const Barbell: excercise = {
  id: 1,
  name: "Barbell",
  sets: [{ amountKg: 10, reps: 2 }],
  amountSets: 1,
};


// Maak een flatlist header en een flatlist voor de reps enzo.
// Stack voor oefening



function Gyms() {
  return (
    <ThemedView style={styles.main}>
      <ScrollView contentContainerStyle={styles.content}>
        <View>
          <Text style={styles.greeting}>Push Day</Text>
        </View>
        <View style={styles.valueRow}>
          <View>
            <Text>Verstreken tijd</Text>
            <Text style={styles.bigText}>18:42</Text>
          </View>
          <View>
            <Text>Totaal volume</Text>
            <Text style={styles.bigText}>1.200 kg</Text>
          </View>
        </View>

        <View style={styles.cardLined}>
          <View style={styles.valueRow}>
            <Image></Image>
            <Text style={styles.bigText}>Barbell Bench Press</Text>
          </View>
        </View>
        <Pressable style={styles.buttonLined}>
          <Text style={styles.buttonLinedText}>+ Oefening toevoegen</Text>
        </Pressable>

        <Pressable style={styles.buttonFilled}>
          <Text style={styles.buttonText}>Bewaren</Text>
        </Pressable>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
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

export default Gyms;
