import {
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { TopTabs } from "expo-router/js-top-tabs";

export default function PagesLayout() {
  return (
    <TopTabs overScrollMode={"never"}
      tabBarPosition="bottom"
      screenOptions={{
        tabBarPressColor: "transparent",
        swipeEnabled: true,
        // animationEnabled: true,
        tabBarStyle: {
          position: "absolute",
          bottom: 20,
          left: 16,
          right: 16,
          height: 64,
          borderRadius: 28,
          backgroundColor: "rgba(20, 20, 27, 0.89)",
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: "rgba(241, 233, 233, 0.11)",
          elevation: 8,
        },
        tabBarActiveTintColor: "#FFFFFF",

        tabBarInactiveTintColor: "#474749",
        tabBarIndicatorStyle: {
          backgroundColor: "#FFFFFF",
          width: 30,
          marginHorizontal: 28,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
        },
      }}
    >
      <TopTabs.Screen
        name="index"
        options={{
          title: "Bosh sahifa",
          tabBarIcon: ({ focused, color }) => (
            <Feather name="home" size={18} color={color} />
          ),
        }}
      />
      <TopTabs.Screen
        name="music"
        options={{
          title: "Musiqa",
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name="musical-note"
              size={18}
              style={{
                transitionDuration: 4000,
                shadowColor: "white",
                shadowOffset: "0 0 10px",
                shadowOpacity: 1,
              }}
              color={color}
            />
          ),
        }}
      />
      <TopTabs.Screen
        name="AIFriend"
        options={{
          title: "AI / Do'st",
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name="robot-love-outline"
              size={18}
              color={color}
            />
          ),
        }}
      />
      <TopTabs.Screen
        name="memories"
        options={{
          title: "Eng Sevimli",
          tabBarIcon: ({ focused, color }) => (
            <FontAwesome5 name="memory" size={18} color={color} />
          ),
        }}
      />
    </TopTabs>
  );
}
