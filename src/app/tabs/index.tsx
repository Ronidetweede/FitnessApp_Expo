import { ThemedView } from "@/components/themed-view";
import { AuthContext } from "@/context/AuthContext";
import { DataContext } from "@/context/DataContext";
import { ActiveWorkout, Workout } from "@/types";
import { useContext } from "react";
import { Pedometer } from "expo-sensors";
import { View , Text, SafeAreaView, StyleSheet, ScrollView, Image, FlatList, Pressable} from "react-native";
import { StepContext } from "@/context/StepsContext";
import { router } from "expo-router";

const Home = () => {

  const { workouts, loading, error, getMonthlyWorkoutTime, getMonthlyWorkouts } = useContext(DataContext);
  const {steps, stepGoal, stepPercentage, stepTodo} = useContext(StepContext);

  const recentWorkouts : Workout[] = workouts.slice(0,3);
  const monthWorkouts = getMonthlyWorkouts();
  
  const {session} = useContext(AuthContext)

  const user = session?.user;

  const today = new Date();

  const totalTime = getMonthlyWorkoutTime();

  const hours = Math.floor(totalTime / 3600000);
  const minutes = Math.floor((totalTime / 60000) % 60);

  return (
    <ThemedView style={styles.main}>
      <ScrollView contentContainerStyle={styles.content}>
        <View>
          <Text style={styles.greeting}>Hoi, {user?.email} </Text>
          <Text style={styles.date}>{today.toLocaleDateString("nl-Be")}</Text>
        </View>

        <View style={styles.cardcolored}>
          <Text style={styles.cardTitle}>Stappen vandaag</Text>
          <Text style={styles.bigText}>{steps} / {stepGoal} stappen</Text>
          <View style={styles.valueRow}>
            <Text style={styles.text}>{stepPercentage}% van je dagdoel</Text>
            <Text style={styles.text}>Nog {stepTodo} te gaan</Text>
          </View>
        </View>

        <View style={styles.valueRow}>
          <View style={styles.cardLined}>
            <Text style={styles.textSmall}>Workouts deze maand</Text>
            <Text style={styles.bigText}>{monthWorkouts}</Text>
            <Text style={styles.text}>{today.toLocaleDateString("en-us", {month:"long", year:"numeric"})}</Text>
          </View>
          <View style={styles.cardLined}>
            <Text style={styles.textSmall}>Totale trainingstijd</Text>
            <Text style={[styles.bigText, {textAlign:"center"}]}>{hours}h {minutes}m</Text>
            <Text style={styles.text}>Deze maand</Text>
            </View>
        </View>

        <View style={styles.valueRow}>
          <Text style={styles.bigText}>Recente workouts</Text>
          <Text style={styles.text}>Laatste 3</Text>
        </View>

      <FlatList data={recentWorkouts} 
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
            <Text style={styles.text}>{Math.floor((new Date(item.finished_at).getTime() - new Date(item.started_at).getTime()) / 60000)} min -  kg volume</Text>
          </View>
          <View style={styles.valueRow}>
            <Text style={styles.text}>{new Date(item.finished_at).toLocaleDateString("nl-BE", {day: "numeric", month:"short"})}</Text>
          </View>
        </View>
      </View> 
        </Pressable>
        )}
        ListEmptyComponent={<Text>Je hebt nog geen workouts.</Text>}>
        </FlatList>
      {/* <View style={styles.containerWorkout}>
        <View style={styles.rowWorkout}> 
          <View style={styles.imageContainer}>
            <Image source={require('@/assets/images/dumbbell.png')} style={styles.image}></Image>
          </View>
          <View style={styles.valueCol}>
            <Text style={styles.bigText}>Pull day</Text>
            <Text style={styles.text}>48 min - 4.320 kg volume</Text>
          </View>
          <View style={styles.valueRow}>
            <Text style={styles.text}>28 okt</Text>
          </View>
        </View>
      </View> 
       */}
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
