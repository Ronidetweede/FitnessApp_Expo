import { NativeTabs } from "expo-router/build/native-tabs/NativeTabs.js";

// AI zei dit, idk of goed
import { useSegments  } from "expo-router";

const TabLayout = () => {

  // AI
  const segments = useSegments();
  // AI
  const hideTabs = segments.includes("[id]");

  return (
    <>
      <NativeTabs tintColor={"#ff2335"} hidden={hideTabs}>
        <NativeTabs.Trigger name="index" >
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={"house"} md={"home"} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="login" >
          <NativeTabs.Trigger.Label>Login</NativeTabs.Trigger.Label>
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