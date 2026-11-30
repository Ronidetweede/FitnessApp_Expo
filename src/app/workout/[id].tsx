// Maak een flatlist header en een flatlist voor de reps enzo.
// Stack voor oefening

import { ThemedView } from "@/components/themed-view";
import { integrateWithRouter, Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, View, Image, Text, Pressable, StyleSheet, FlatList } from "react-native";


const days : TrainDay[] = [{id: 1,name: "PushDay",  excercises: [{id: 1, name: "Bench", sets:[{reps: 10, weight: 20}, {reps: 5, weight: 12}]}, {id: 2, name: "Shoulder", sets:[{reps:4, weight: 8}, {reps: 1, weight: 9}]}]}]

const Push : TrainDay = {
  id: 1,
  name: "PushDay",
  excercises: [{id: 1, name: "Bench", sets:[{reps: 10, weight: 20}, {reps: 5, weight: 12}]}, {id: 2, name: "Shoulder", sets:[{reps:4, weight: 8}, {reps: 1, weight: 9}]}]
}

interface TrainDay{
  id: number,
  name: string,
  excercises: Excercise[]
}

interface Excercise{
  id: number,
  name: string,
  image?: string,
  sets: Set[]
}

interface Set{
  reps: number,
  weight: number
}

const ExcerciseBoxComponent = ({excerciseGet} : {excerciseGet: Excercise}) => {
  
  return(
    <View style={styles.cardLined}>
      <View style={styles.valueRow}>
        <Image></Image>
        <Text style={styles.bigText}>{excerciseGet.name}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text>SET</Text>
        <Text>PREVIOUS</Text>
        <Text>KG</Text>
        <Text>REPS</Text>
        <Text>;</Text>
      </View>
      <FlatList 
        data={excerciseGet.sets}
        renderItem={({item, index}) => <ExcerciseAmountComponent index={index} set={item}/>}
      />
    </View>
)
}

const ExcerciseAmountComponent = ({set , index} : {set: Set, index: number}) => {
    return(
      <View style={styles.valueRowExcercises}>
        <Text>{index + 1}</Text>
        <Text>{set.reps}x{set.weight}</Text>
        <Text>{set.reps}</Text>
        <Text>{set.weight}</Text>
        <Text>;</Text>
      </View>
    )
}

const Gyms = () => {
  
const { id } = useLocalSearchParams<{ id: string }>();

  return (
    
    <ThemedView style={styles.main}>
    <Stack.Screen
        options={{ title: "Oefening details" }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        
        <View>
          <Text style={styles.greeting}>Push Day</Text>
        </View>
        <View style={styles.fadedBackGround}>
          <View >
            <Text>Verstreken tijd</Text>
            <Text style={styles.bigText}>18:42</Text>
          </View>
          <View>
            <Text>Totaal volume</Text>
            <Text style={styles.bigText}>1.200 kg</Text>
          </View>
        </View>

        {/* Een manier vinden dat het per dag laad */}
        <FlatList
          data={days[0].excercises}
          renderItem={({item}) => <ExcerciseBoxComponent excerciseGet={item}/>} 
          keyExtractor={(item) => item.id.toString()}
          />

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

export default Gyms;
