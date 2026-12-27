import { pageStyles } from "@/constants/pageStyles";
import { ScrollView , StyleSheet, Image, View, Text, FlatList} from "react-native";
import { ThemedView } from "@/components/themed-view";
import { useLocalSearchParams } from "expo-router";
import { WorkoutContext } from "@/context/WorkoutContext";
import { useContext, useEffect, useState } from "react";
import { Exercise } from "@/types/types";

const ExerciseDetails = () => {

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
  
  if(!exercise) return(<Text style={styles.empty}>..Loading</Text>)

    return (
        <>
        <ThemedView style={[pageStyles.screen, pageStyles.detail, pageStyles.stacked]}>
          <Image source={{uri : baseUrl + exercise.image}} style={styles.demo}></Image>
            <Text style={pageStyles.detailTitle}>{exercise.name}</Text>
          <ScrollView style={styles.muscles}>
            <Text style={styles.body}>Primair: {exercise.target}</Text>
            <Text style={styles.body}>Secundair: {exercise.secondary_muscles.join(', ')}</Text>
          </ScrollView>
          <FlatList
            style={styles.stepList}
            contentContainerStyle={styles.instructions}
            ListHeaderComponent={<Text style={styles.bigText}>Uitvoering</Text>}
            data={exercise.instruction_steps.en}
            keyExtractor={(_, index) => String(index)}
            renderItem={({item, index}) => (
              <Text style={styles.instruction}>{index + 1}. {item}</Text>
            )}
          />
        </ThemedView>
        </>
    )
}

export default ExerciseDetails;
    
const styles = StyleSheet.create({
  bigText: {
    color: "#F5F5F7",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
  },
  body: { fontSize: 16, lineHeight: 23, color: "#F5F5F7" },
  empty: {
    fontSize: 15,
    lineHeight: 21,
    color: "#A1A1AA",
    textAlign: "center",
    paddingVertical: 30,
  },
  demo: {
    width: "100%",
    height: "25%",
    maxHeight: 220,
    resizeMode: "contain",
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  muscles: { flexGrow: 0, maxHeight: "20%" },
  stepList: { flex: 1 },
  instructions: { gap: 4, paddingBottom: pageStyles.content.paddingBottom },
  instruction: {
    fontSize: 16,
    lineHeight: 24,
    color: "#F5F5F7",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C31",
  },
});
