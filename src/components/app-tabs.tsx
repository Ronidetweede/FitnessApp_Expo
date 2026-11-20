import Home from "@/app";
import GymsPage from "@/app/gyms";
import settings from "@/app/settings";
import Workout from "@/app/workout";
import * as React from "react";
import {
  Image,
  StyleSheet,
  useWindowDimensions
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SceneMap, TabBar, TabBarItem, TabView } from "react-native-tab-view";

const renderScene = SceneMap({
  first: Home,
  second: Workout,
  third: GymsPage,
  fourth: settings,
});

export default function App() {
  const insets = useSafeAreaInsets();
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);

  const ICONS = {
    home: require("@/assets/images/pencil.png"),
    gyms: require("@/assets/images/pencil.png"),
    workout: require("@/assets/images/pencil.png"),
  };

  const routes = [
    { key: "first", title: "Home", icon: "home" },
    { key: "second", title: "Workout", icon: "workout" },
    { key: "third", title: "Gyms", icon: "gyms" },
    { key: "fourth", title: "Settings", icon: "settings" },
  ];

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
      tabBarPosition="bottom"
      commonOptions={{}}
      renderTabBar={(props) => (
        <TabBar
          {...props}
          style={styles.tabBar}
          indicatorStyle={{ backgroundColor: "#0055ff00" }}
          activeColor="#7D131C"
          inactiveColor="#666666"
          renderTabBarItem={(item) => (
            <TabBarItem
              {...item}
              icon={() => (
                <Image source={require(`@/assets/images/pencil.png`)} />
              )}
              style={
                index === routes.findIndex((e) => e.key === item.route.key)
                  ? styles.activeTab
                  : styles.inActiveTab
              }
              // label={() => <Text>Hello</Text>}
            />
          )}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  inActiveTab: {},
  activeTab: { backgroundColor: "#F9F1F2", borderRadius: 8 },
  tabBar: { backgroundColor: "white", paddingBottom: 16 },
});
