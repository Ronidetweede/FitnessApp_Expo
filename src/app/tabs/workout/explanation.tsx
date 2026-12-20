import { defaultTabsSlotRender } from "expo-router/build/ui/TabSlot.js"
import { ScrollView , StyleSheet, Image, View, Text, FlatList} from "react-native";
import { ThemedView } from "@/components/themed-view";
import { useLocalSearchParams } from "expo-router";
import { WorkoutContext } from "@/context/WorkoutContext";
import { useContext, useEffect, useState } from "react";
import { Exercise } from "@/types";
import { Items } from "@expo/ui/swift-ui";

const explanation = () => {

  const {getExerciseById} = useContext(WorkoutContext);
  
  const { id } = useLocalSearchParams<{ id: string }>();

  const [exercise, setExercise] = useState<Exercise>();

  const baseUrl ="https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";

  useEffect(() => {
      const loadExercise = async () => {

          const exerciseToSet = await getExerciseById(id);

          setExercise(exerciseToSet);
      };

      loadExercise();

  }, [id]);
  

  if(!exercise) return(<Text>..Loading</Text>)

    return (
        <>
        <ThemedView style={styles.main}>
          <Image source={{uri : baseUrl + exercise.image}} style={{width:50, height:50, borderRadius:24, borderColor:"#000000", borderWidth:1}}></Image>
            <Text style={styles.bigText}>{exercise.name}</Text>
        <ScrollView contentContainerStyle={styles.pageContent}>
            <View>
                <Text>Primair: {exercise.target}</Text>
                <Text>Secundair: {exercise.secondary_muscles.join(', ')}</Text>
            </View>

            <View style={{display:"flex", flexDirection:"column", gap: 8 }}>
                <Text style={styles.bigText}>Uitvoering</Text>
                <FlatList contentContainerStyle={{ display:"flex", flexDirection:"column", gap:8}}
                data={exercise.instruction_steps.en}
                keyExtractor={(item) => item}
                renderItem={({item, index}) => (
                  <Text>{index + 1 }. {item}</Text>
                )}
                >

                </FlatList>
            </View>
          
          {/* Aanpassen */}
            {/* <View style={styles.cardcolored}>
                <View>
                    <Image></Image>
                    <View>
                        <Text>Persoonlijk record</Text>
                        <Text style={styles.bigText}>70 Kg x 1 rep</Text>
                    </View>
                    </View>
                    <Text>10 okt</Text>
            </View> */}

        </ScrollView>
        </ThemedView>
        </>
    )
}

export default explanation;
    
const styles = StyleSheet.create({

    pageContent:{
        display: "flex",
        flexDirection:"column",
        gap: 16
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
