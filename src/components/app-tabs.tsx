import { NativeTabs } from "expo-router/build/native-tabs/NativeTabs.js";
import { useSegments  } from "expo-router";

const TabLayout = () => {

  const segments = useSegments();
  const hideTabs = segments.includes("[id]");

  return (
    <>
      <NativeTabs
        backgroundColor="#222225"
        iconColor={{ default: "#A1A1AA", selected: "#ff2335" }}
        labelStyle={{ default: { color: "#A1A1AA" }, selected: { color: "#ff2335" } }}
        tintColor={"#ff2335"} hidden={hideTabs}>
        <NativeTabs.Trigger name="index" >
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={"house"} md={"home"} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="workout">
          <NativeTabs.Trigger.Label>Workout</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={"dumbbell"} md={"sports_gymnastics"} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="gyms">
          <NativeTabs.Trigger.Label>Gyms</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={"location.app.fill"} md={"location_on"} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="settings">
          <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={"gearshape"} md={"settings"} />
        </NativeTabs.Trigger>

      </NativeTabs>
    </>
  )
}

export default TabLayout;