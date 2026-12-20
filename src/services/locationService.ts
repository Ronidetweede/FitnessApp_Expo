import * as Location from "expo-location";

export const getUserLocation = async () => {

    const permission =
        await Location.requestForegroundPermissionsAsync();

    if (!permission.granted) {
        throw new Error("Location permission denied");
    }

    const location =
        await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced
        });

    return location.coords;
};