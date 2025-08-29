import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import FakeNewsScreen from "../screens/FakeNewsScreen";
import FraudScreen from "../screens/FraudScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarIcon: ({ color, size}) => {
          let iconName;
          if (route.name === "Home"){
            iconName = "home";
          } else if (route.name === "Fake News"){
            iconName = "newspaper";
          } else if (route.name === "Fraud Detection"){
            iconName = "warning";
          }
          return <Ionicons name={iconName as any} color={color} size={size} />
        },
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Fake News" component={FakeNewsScreen} />
      <Tab.Screen name="Fraud Detection" component={FraudScreen} />
    </Tab.Navigator>
  );
}