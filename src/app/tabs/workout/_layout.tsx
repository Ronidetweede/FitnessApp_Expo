import { Stack } from "expo-router";

export default function WorkoutLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: "#141416" },
      headerTintColor: "#ff2335",
      headerTitleStyle: { color: "#F5F5F7" },
      contentStyle: { backgroundColor: "#141416" },
      headerBackButtonDisplayMode:"minimal"
    }}>
      <Stack.Screen
        name="index"
        options={{ headerShown: false, title:"Workout" }}
      />
      <Stack.Screen
        name="[id]"
        options={{ title: "Oefening" }}
      />
      <Stack.Screen
        name="active-workout"
        options={{ title: "Activeworkout" }}
      />
      <Stack.Screen name="search-exercises"
          options={{
            presentation:"modal",
            animation:"slide_from_bottom",
            headerShown:false
            }}
      ></Stack.Screen>
      <Stack.Screen name="exercise-details" options={{headerShown:false}} />
      <Stack.Screen name="create-routine"
          options={{
            presentation:"modal",
            animation:"slide_from_bottom",
            headerShown:false
            }}
      ></Stack.Screen>
    </Stack>
  );
}