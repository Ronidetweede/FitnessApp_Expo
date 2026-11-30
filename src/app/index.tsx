import { ThemedView } from "@/components/themed-view";
import { AuthContext } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { router } from "expo-router";
import { useContext } from "react";
import { View , Text, SafeAreaView, StyleSheet, ScrollView, Image, FlatList, Pressable} from "react-native";
import { FlipInEasyX } from "react-native-reanimated";


const Home = () => {

  const {session} = useContext(AuthContext)

  const user = session?.user;

  const today = new Date().toLocaleDateString("nl-Be");

  return (
    <ThemedView style={styles.main}>
      <ScrollView contentContainerStyle={styles.content}>
        <View>
          <Text style={styles.greeting}>Hoi, {user?.email} </Text>
          <Text style={styles.date}>{today}</Text>
        </View>

        <View style={styles.cardcolored}>
          <Text style={styles.cardTitle}>Stappen vandaag</Text>
          <Text style={styles.bigText}>6.420 / 8.000 stappen</Text>
          <View style={styles.valueRow}>
            <Text style={styles.text}>80% van je dagdoel</Text>
            <Text style={styles.text}>Nog 1.580 te gaan</Text>
          </View>
        </View>

        <View style={styles.valueRow}>
          <View style={styles.cardLined}>
            <Text style={styles.textSmall}>Workouts deze maand</Text>
            <Text style={styles.bigText}>12</Text>
            <Text style={styles.text}>Oktober 2026</Text>
          </View>
          <View style={styles.cardLined}>
            <Text style={styles.textSmall}>Totale trainingstijd</Text>
            <Text style={styles.bigText}>9u 24m</Text>
            <Text style={styles.text}>Deze maand</Text>
            </View>
        </View>

        <View style={styles.valueRow}>
          <Text style={styles.bigText}>Recente workouts</Text>
          <Text style={styles.text}>Laatste 3</Text>
        </View>

      <View style={styles.containerWorkout}>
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
      <View style={styles.containerWorkout}>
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
      <View style={styles.containerWorkout}>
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
  cardLined:{padding: 16, borderRadius: 12, borderWidth: 1, borderColor:"#D6D6D6",  gap: 12 },

  textSmall:{fontSize: 12},
  cardTitle: { fontSize: 18, fontWeight: "600", color: "#000" },
  bigText: { fontSize: 22, fontWeight: "bold", color: "#000" },
  text: { color: "#333" },
});


export default Home;
