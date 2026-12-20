import { defaultTabsSlotRender } from "expo-router/build/ui/TabSlot.js"
import { ScrollView , StyleSheet, Image, View, Text, Pressable} from "react-native";
import { ThemedView } from "@/components/themed-view";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import { Button } from "react-native";
import { StepContext } from "@/context/StepsContext";

const Settings = () => {

    const {session} = useContext(AuthContext)

    const user = session?.user;

    const {stepGoal} = useContext(StepContext);

    const { signOut } = useContext(AuthContext);

    const {updateStepGoal} = useContext(StepContext);

    return (
        <>
        <ThemedView style={[styles.main, {gap:20}]}>
            <View>
            <Text style={styles.greeting}>Settings</Text>
            <Text style={styles.textSmall}>Stel je tracker in op jouw training</Text>

            </View>
        <ScrollView contentContainerStyle={styles.pageContent}>
            
            <View><Text style={styles.bigText}>Doelen & eenheden</Text>
            <View style={styles.cardLined}>
                <Text>Dagelijks stappendoel</Text>
                <View style={styles.valueRow}>
                    <Pressable onPress={() => updateStepGoal(stepGoal - 500)} style={{padding:10, backgroundColor:"#6e6e6e", borderRadius:8}}><Text style={{color:"#FFFFFF"}} >-</Text></Pressable>
                        <View>
                            <Text style={styles.bigText}>{stepGoal} Steps</Text>
                            <Text style={styles.textSmall}>stappen per dag</Text>
                        </View>
                    <Pressable onPress={() => updateStepGoal(stepGoal + 500)} style={{padding:10, backgroundColor:"#6e6e6e", borderRadius:8}}><Text style={{color:"#FFFFFF"}} >+</Text></Pressable>
                </View>
            </View>
            </View>

                <View style={[styles.cardLined, {display:"flex", flexDirection:"row", justifyContent:"space-between", alignItems:"center"}]}>
                    <Text>Gewichtseenheid</Text>
                    <View style={[styles.valueRow]}>
                        <Pressable style={{backgroundColor:"#171717", borderRadius:6, padding:10}}><Text style={{color:"#FFFFFF"}}>Kg</Text></Pressable>
                        <Pressable style={{backgroundColor:"#F3F3F3", borderRadius:6, padding:10}}><Text style={{color:"#666666"}}>lbs</Text></Pressable>
                    </View>
                </View>

            <View><Text style={styles.bigText}>Profiel</Text>
            <View style={[styles.cardLined, {display:"flex",flexDirection:"row", justifyContent:"space-between"}]}>
                <View>
                    <Image></Image>
                    <View>
                        <Text style={styles.bigText}>{user?.email}</Text>
                        <Text>Profiel Instellingen</Text>
                    </View>
                </View>
                <Text>-</Text>
                

            </View>
            </View>
            <Button title="Uitloggen" onPress={signOut} />
        </ScrollView>
        </ThemedView>
        </>
    )
}

export default Settings;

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
