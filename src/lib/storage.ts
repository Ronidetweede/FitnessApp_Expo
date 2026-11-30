import AsyncStorage from "@react-native-async-storage/async-storage";

interface Settings{
    stepGoal: number,
    weightUnit: "kg" | "lbs"
}

const defaultSettings : Settings = {
    stepGoal : 8000,
    weightUnit: "kg"
}


export const saveSettings = async ( userId: string, settings: Settings) => {
  await AsyncStorage.setItem(`settings_${userId}`,JSON.stringify(settings));
};

export const loadSettings = async (userId: string): Promise<Settings> => {const value = await AsyncStorage.getItem(`settings_${userId}`);
  if (value !== null) {
    return JSON.parse(value);
  }
  return defaultSettings;
};