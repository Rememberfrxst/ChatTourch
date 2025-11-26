import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet, Pressable } from "react-native";
import ChatsStackNavigator from "@/navigation/ChatsStackNavigator";
import StatusStackNavigator from "@/navigation/StatusStackNavigator";
import CallsStackNavigator from "@/navigation/CallsStackNavigator";
import ProfileStackNavigator from "@/navigation/ProfileStackNavigator";
import { useTheme } from "@/hooks/useTheme";
import { useNavigation } from "@react-navigation/native";

export type MainTabParamList = {
  ChatsTab: undefined;
  StatusTab: undefined;
  NewChatTab: undefined;
  CallsTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  const { theme, isDark } = useTheme();
  const navigation = useNavigation();

  return (
    <Tab.Navigator
      initialRouteName="ChatsTab"
      screenOptions={{
        tabBarActiveTintColor: theme.tabIconSelected,
        tabBarInactiveTintColor: theme.tabIconDefault,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: Platform.select({
            ios: "transparent",
            android: theme.backgroundRoot,
          }),
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarBackground: () =>
          Platform.OS === "ios" ? (
            <BlurView
              intensity={100}
              tint={isDark ? "dark" : "light"}
              style={StyleSheet.absoluteFill}
            />
          ) : null,
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="ChatsTab"
        component={ChatsStackNavigator}
        options={{
          title: "Chats",
          tabBarIcon: ({ color, size }) => (
            <Feather name="message-circle" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="StatusTab"
        component={StatusStackNavigator}
        options={{
          title: "Status",
          tabBarIcon: ({ color, size }) => (
            <Feather name="disc" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="NewChatTab"
        component={EmptyComponent}
        options={{
          title: "",
          tabBarIcon: ({ color, size }) => (
            <Feather name="plus-circle" size={32} color={theme.primary} />
          ),
        }}
        listeners={({ navigation: nav }) => ({
          tabPress: (e) => {
            e.preventDefault();
            (nav as any).navigate("ChatsTab", { screen: "ContactList" });
          },
        })}
      />
      <Tab.Screen
        name="CallsTab"
        component={CallsStackNavigator}
        options={{
          title: "Calls",
          tabBarIcon: ({ color, size }) => (
            <Feather name="phone" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function EmptyComponent() {
  return null;
}
