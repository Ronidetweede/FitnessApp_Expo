import { pageStyles } from "@/constants/pageStyles";
import { ThemedView } from "@/components/themed-view";
import {useState } from "react";
import { View , Text, StyleSheet, ScrollView, Button} from "react-native";
import { getUserLocation } from "@/services/locationService";
import { getNearbyGyms } from "@/services/gymService";

const Gyms = () => {
  
  const [loading, setLoading] = useState(false);

  const [errorText, setErrorText] = useState("");

  const findNearbyGyms = async () => {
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
    <ThemedView style={[pageStyles.screen, pageStyles.tab]}>
      <ScrollView contentContainerStyle={pageStyles.content}>
        <View style={pageStyles.header}>
          <Text style={pageStyles.title}>Find My Gym</Text>
          <Text style={pageStyles.subtitle}>Vind een plek om te trainen</Text>
        </View>
        <Text style={errorText ? styles.error : {display:"none"}}>{errorText}</Text>
      <Button color="#ff2335"
    title={loading ? "Searching gyms..." : "Find nearby gyms"}
    onPress={findNearbyGyms}
    disabled={loading}

/>
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  error: { fontSize: 16, lineHeight: 23, color: "#ff6875" },
});


export default Gyms;
