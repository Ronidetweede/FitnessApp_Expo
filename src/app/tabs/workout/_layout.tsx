import { Stack } from "expo-router";

export default function WorkoutLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="[id]"
        options={{ title: "Oefening" }}
      />
      <Stack.Screen
        name="active"
        options={{ title: "Activeworkout" }}
      />
      <Stack.Screen name="search_exer"
          options={{
            presentation:"modal",
            animation:"slide_from_bottom",
            headerShown:false
            }}
      ></Stack.Screen>
      <Stack.Screen name="explain_exer"
          options={{
            presentation:"modal",
            animation:"slide_from_right",
            headerShown:false
            }}
      ></Stack.Screen>
      <Stack.Screen name="makerout"
          options={{
            presentation:"modal",
            animation:"slide_from_bottom",
            headerShown:false
            }}
      ></Stack.Screen>
    </Stack>
  );
}
