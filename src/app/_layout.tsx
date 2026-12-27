import {
  Stack,
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "expo-router";

import { useContext } from "react";
import {ActivityIndicator,View,useColorScheme,} from "react-native";
import AuthProvider, { AuthContext,} from "../context/AuthContext";
import DataProvider from "@/context/DataContext";
import WorkoutProvider from "@/context/WorkoutContext";
import StepProvider from "@/context/StepsContext";
import RoutineProvider from "@/context/RoutineContext";

const RootNavigator = () => {
  const { session, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#141416", justifyContent: "center" }}>
        <ActivityIndicator color="#ff2335" size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: "#141416" }, headerShown: false }}>

      <Stack.Protected guard={session === null}>
        <Stack.Screen name="login" />
      </Stack.Protected>

      <Stack.Protected guard={session !== null}>
        <Stack.Screen name="tabs" />
      </Stack.Protected>

    </Stack>
  );
};

const RootLayout = () => {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <DataProvider>
        <WorkoutProvider>
        <RoutineProvider>
        <StepProvider>
        <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
          <RootNavigator />
        </ThemeProvider>
        </StepProvider>
        </RoutineProvider>
        </WorkoutProvider>
      </DataProvider>
    </AuthProvider>
  );
};

export default RootLayout;