import { ThemedView } from "@/components/themed-view";
import { pageStyles } from "@/constants/pageStyles";
import { getNearbyGyms } from "@/services/gymService";
import { getUserLocation } from "@/services/locationService";
import type { Gym } from "@/types/gym";
import { useState } from "react";
import MapView, { Marker } from "react-native-maps";
import {
  Button,
  FlatList,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const Gyms = () => {
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [gyms, setGyms] = useState<Gym[]>([]);

  const findNearbyGyms = async () => {
    try {
      setLoading(true);
      const location = await getUserLocation();
      setGyms(await getNearbyGyms(location.latitude, location.longitude));
      setErrorText("");
    } catch (error) {
      setErrorText(`${error}`);

    } finally {
      setLoading(false);
    }
  };

  const openGoogleMaps = (gym: Gym) => {
    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${gym.latitude},${gym.longitude}`,
    );
  };

  return (
    <ThemedView style={[pageStyles.screen, pageStyles.tab]}>
      <FlatList
        data={gyms}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={pageStyles.header}>
              <Text style={pageStyles.title}>Find My Gym</Text>
              <Text style={pageStyles.subtitle}>
                Vind een plek om te trainen
              </Text>
            </View>
            {errorText && <Text style={styles.error}>{errorText}</Text>}
            <Button
              color="#ff2335"
              title={loading ? "Searching gyms..." : "Find nearby gyms"}
              onPress={findNearbyGyms}
              disabled={loading}
            />
            {gyms.length > 0 && (
              <View style={styles.historyHeader}>
                <Text style={styles.bigText}>Gevonden gyms</Text>
                <Text style={styles.text}>{gyms.length}</Text>
              </View>
            )}
          </View>
        }
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => openGoogleMaps(item)}>
            <View style={styles.row}>
              <View style={styles.imageContainer}>
                <Image
                  source={require("@/assets/images/dumbbell.png")}
                  style={styles.image}
                />
              </View>
              <View style={styles.valueCol}>
                <Text style={styles.bigText}>{item.name}</Text>
                <Text style={styles.text}>
                  {item.address || "Adress niet beschikbaar"}
                </Text>
                <Text style={styles.text}>
                  {item.openingHours?.trim() || "Uren niet beschikbaar"}
                </Text>
              </View>
              <Text style={styles.distance}>{Math.round(item.distance)} m</Text>
            </View>
          </Pressable>
        )}
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  content: { paddingBottom: pageStyles.content.paddingBottom },
  header: { gap: 16 },
  error: { fontSize: 16, lineHeight: 23, color: "#ff6875" },
  historyHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    justifyContent: "space-between",
    marginHorizontal: -16,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C31",
    paddingVertical: 14,
  },
  imageContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#222225",
  },
  image: { width: 24, height: 24, tintColor: "#ff5967" },
  valueCol: { flex: 1, gap: 4 },
  bigText: {
    color: "#F5F5F7",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: -0.25,
    flexShrink: 1,
  },
  text: { fontSize: 14, lineHeight: 21, color: "#A1A1AA", flexShrink: 1 },
  distance: {
    alignSelf: "flex-start",
    paddingTop: 2,
    fontSize: 14,
    lineHeight: 21,
    color: "#A1A1AA",
  },
});

export default Gyms;
