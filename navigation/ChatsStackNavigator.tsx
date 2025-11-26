import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChatsListScreen from "@/screens/ChatsListScreen";
import ChatScreen from "@/screens/ChatScreen";
import ContactListScreen from "@/screens/ContactListScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type ChatsStackParamList = {
  ChatsList: undefined;
  Chat: { contactId: string; contactName: string; contactAvatar: string };
  ContactList: undefined;
};

const Stack = createNativeStackNavigator<ChatsStackParamList>();

export default function ChatsStackNavigator() {
  const { theme, isDark } = useTheme();
  
  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>
      <Stack.Screen
        name="ChatsList"
        component={ChatsListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Chat"
        component={ChatScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ContactList"
        component={ContactListScreen}
        options={{ title: "New Chat" }}
      />
    </Stack.Navigator>
  );
}
