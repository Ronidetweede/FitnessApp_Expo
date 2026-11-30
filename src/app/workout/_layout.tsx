import { Stack } from "expo-router";

export default function GymsLayout() {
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
    </Stack>
  );
}
