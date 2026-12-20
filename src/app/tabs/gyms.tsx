import { ThemedView } from "@/components/themed-view";
import { AuthContext } from "@/context/AuthContext";
import { DataContext } from "@/context/DataContext";
import { ActiveWorkout, Workout } from "@/types";
import { useContext, useState } from "react";
import { Pedometer } from "expo-sensors";
import { View , Text, SafeAreaView, StyleSheet, ScrollView, Image, FlatList, Pressable, Button} from "react-native";
import { StepContext } from "@/context/StepsContext";
import { router } from "expo-router";
import { getUserLocation } from "@/services/locationService";
import { getNearbyGyms } from "@/services/gymFindService";

const Home = () => {
  
  const [loading, setLoading] = useState(false);

  const [errorText, setErrorText] = useState("");

  const testGyms = async () => {
    try {
        setLoading(true);
        const location = await getUserLocation();

        const gyms = await getNearbyGyms(
            location.latitude,
            location.longitude
        );

        console.log(gyms);
        setErrorText("");
      } catch (error) {
        setErrorText("Failed to load Gyms")
        console.error(error);
      }
      setLoading(false);
};

  return (
    <ThemedView style={styles.main}>
      <ScrollView contentContainerStyle={styles.content}>
        <View>
          <Text style={styles.greeting}>Find My Gym</Text>
          <Text style={styles.date}>Vind een plek om te trainen</Text>
        </View>
        <Text style={errorText ? {color:"#ff0000FF"} : {display:"none"}}>{errorText}</Text>
      <Button
    title={loading ? "Searching gyms..." : "Find nearby gyms"}
    onPress={testGyms}
    disabled={loading}

/>
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  main:{paddingLeft: 16 , paddingRight: 16, flex: 1, backgroundColor: "#fff", paddingTop:50 },
  imageContainer:{width:38, height:38, borderRadius:8, backgroundColor:"#66666643",display:"flex", justifyContent:"center",alignItems:"center"},
  image: {alignSelf:"center"},
  rowWorkout:{flexDirection:"row", display:"flex", gap:12, alignContent:"center", alignItems:"center"},
  valueRow: {flexDirection:"row", display:"flex", justifyContent:"space-between", alignContent:"center", alignItems:"center"},
  valueCol: {flexDirection:"column", display:"flex", justifyContent:"space-between"},
  container: { flex: 1, backgroundColor: "#fff", paddingTop:50 },
  containerWorkout: { flex: 1, backgroundColor: "#fff", paddingTop: 12, paddingBottom:12, borderBottomColor:"#3a3a3a63", borderBottomWidth:1, gap:6},
  content: { padding: 16, gap: 16 },
  greeting: { fontSize: 28, fontWeight: "bold", color: "#000" },
  date: { fontSize: 14, color: "#666" },
  cardcolored: { padding: 16, borderRadius: 12, backgroundColor: "#f5f5f5", gap: 12 },
  cardLined:{padding: 16, borderRadius: 12, borderWidth: 1, borderColor:"#D6D6D6",  gap: 12, display:"flex",alignItems:"center" },

  textSmall:{fontSize: 12},
  cardTitle: { fontSize: 18, fontWeight: "600", color: "#000" },
  bigText: { fontSize: 22, fontWeight: "bold", color: "#000" },
  text: { color: "#333" },
});


export default Home;
