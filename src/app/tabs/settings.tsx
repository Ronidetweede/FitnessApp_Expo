import { pageStyles } from "@/constants/pageStyles";
import { ScrollView , StyleSheet, Image, View, Text, Pressable, Switch, Linking} from "react-native";
import { ThemedView } from "@/components/themed-view";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "@/context/AuthContext";
import { Button } from "react-native";
import { StepContext } from "@/context/StepsContext";
import { DataContext } from "@/context/DataContext";
import * as Location from "expo-location";

const Settings = () => {

    const {session} = useContext(AuthContext)
    const [isEnabled, setIsEnabled] = useState(false);
    const [permission, requestPermission, getPermission] = Location.useForegroundPermissions();    
    const user = session?.user;

    const {stepGoal} = useContext(StepContext);

    const { signOut } = useContext(AuthContext);

    const {updateStepGoal, hasPermission: hasPermissionSteps, checkAvailable} = useContext(StepContext);
    const {weightUnit, updateWeightUnit} = useContext(DataContext);

    return (
        <>
        <ThemedView style={[pageStyles.screen, pageStyles.tab, pageStyles.stacked]}>
            <View style={pageStyles.header}>
            <Text style={pageStyles.title}>Settings</Text>
            <Text style={pageStyles.subtitle}>Stel je tracker in op jouw training</Text>

            </View>
        <ScrollView contentContainerStyle={pageStyles.content}>
            
            <View><Text style={styles.bigText}>Doelen & eenheden</Text>
            <View style={styles.cardLined}>
                <Text style={styles.body}>Dagelijks stappendoel</Text>
                <View style={styles.valueRow}>
                    <Pressable onPress={() => updateStepGoal(stepGoal - 500)} style={styles.stepButton}><Text style={styles.stepSymbol} >-</Text></Pressable>
                        <View style={styles.goal}>
                            <Text style={styles.goalValue}>{stepGoal} Steps</Text>
                            <Text style={styles.textSmall}>stappen per dag</Text>
                        </View>
                    <Pressable onPress={() => updateStepGoal(stepGoal + 500)} style={styles.stepButton}><Text style={styles.stepSymbol} >+</Text></Pressable>
                </View>
            </View>
            </View>

                <View style={styles.units}>
                    <Text style={styles.body}>Gewichtseenheid</Text>
                  <View style={styles.valueRow}>
                      <Pressable onPress={() => updateWeightUnit("kg")} style={weightUnit === "kg" ? styles.activeWeightButton : styles.inActiveWeightButton}>
                          <Text style={{color: weightUnit === "kg" ? "#09090a" : "#dddddf", fontWeight: "700"}}>Kg</Text>
                      </Pressable>

                      <Pressable onPress={() => updateWeightUnit("lbs")} style={weightUnit === "lbs" ? styles.activeWeightButton : styles.inActiveWeightButton}>
                          <Text style={{color: weightUnit === "lbs" ? "#09090a" : "#dddddf", fontWeight: "700"}}>Lbs</Text>
                      </Pressable>
                  </View>
                </View>
          <View>
            <Text style={styles.bigText}>Koppelingen & toegang</Text>
          <View style={styles.profile}>
                <View style={{display:"flex",flexDirection:"row"}}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.email}>Bewegingsgegevens</Text>
                        <Text style={styles.textSmall}>
                            Toestemming voor stappen tellen. 
                            {hasPermissionSteps ? " Toegang toegestaan." : " Toegang geweigerd."}
                        </Text>
                    </View>
                  <Switch
                      value={hasPermissionSteps}
                      onValueChange={() => checkAvailable()}
                      trackColor={{ false: "#52525B", true: "#ff2335" }}
                      thumbColor="#ffffff"
                      ios_backgroundColor="#52525B"/>
                 </View>
            </View>
              <View style={styles.profile}>
                <View style={{display:"flex",flexDirection:"row"}}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.email}>Locatiegegevens</Text>
                        <Text style={styles.textSmall}>
                            Toestemming voor locatie. 
                            {permission?.granted ? " Toegang toegestaan." : " Toegang geweigerd."}
                        </Text>
                    </View>
                  <Switch
                      value={permission?.granted}
                      onValueChange={() => checkAvailable()}
                      trackColor={{ false: "#52525B", true: "#ff2335" }}
                      thumbColor="#ffffff"
                      ios_backgroundColor="#52525B"/>
                 </View>
            </View>
            </View>
            <View><Text style={styles.bigText}>Profiel</Text>
            <View style={styles.profile}>
                <View style={styles.profileInfo}>
                    <Image></Image>
                    <View>
                        <Text style={styles.email}>{user?.email}</Text>
                        <Text style={styles.textSmall}>Profiel Instellingen</Text>
                    </View>
                </View>
                <Text style={styles.body}>-</Text>

            </View>
            </View>
            <Button color="#ff2335" title="Uitloggen" onPress={signOut} />
        </ScrollView>
        </ThemedView>
        </>
    )
}

export default Settings;

const styles = StyleSheet.create({
  textSmall: { fontSize: 15, lineHeight: 21, color: "#A1A1AA" },
  bigText: {
    color: "#F5F5F7",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
  },
  body: { fontSize: 16, lineHeight: 23, color: "#F5F5F7" },
  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "space-between",
  },
  cardLined: {
    backgroundColor: "#222225",
    borderRadius: 12,
    padding: 16,
    gap: 16,
    marginTop: 12,
  },
  stepButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#303034",
  },
  stepSymbol: { color: "#ff6975", fontSize: 24, fontWeight: "500" },
  goal: { alignItems: "center", flexShrink: 1, gap: 3 },
  goalValue: {
    color: "#F5F5F7",
    fontSize: 20,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
    fontVariant: ["tabular-nums"],
    textAlign: "center",
  },
  units: {
    backgroundColor: "#222225",
    borderRadius: 12,
    padding: 16,
    gap: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  activeWeightButton: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 22,
    minHeight: 44,
    minWidth: 52,
    paddingHorizontal: 12,
    backgroundColor: "#ff2335",
  },
  inActiveWeightButton: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 22,
    minHeight: 44,
    minWidth: 52,
    paddingHorizontal: 12,
    backgroundColor: "#303034",
  },
  profile: {
    backgroundColor: "#222225",
    borderRadius: 12,
    padding: 16,
    gap: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
  },
  profileInfo: { flex: 1 },
  email: { fontSize: 16, lineHeight: 23, color: "#F5F5F7", fontWeight: "600", marginBottom: 4 },
});
