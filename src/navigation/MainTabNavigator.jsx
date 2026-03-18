import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screen/main/HomeScreen";
import CameraScreen from "../screen/main/CameraScreen";
import DiscoverScreen from "../screen/main/DiscoverScreen";
import ProfileScreen from "../screen/main/ProfileScreen";
import ChatsScreen from "../screen/main/ChatsScreen";
import ChatRoomScreen from "../screen/main/ChatRoomScreen";

const Tab = createBottomTabNavigator();
const ChatStack = createNativeStackNavigator();

function ChatStackScreen() {
  return (
    <ChatStack.Navigator>
      <ChatStack.Screen name="ChatsList" component={ChatsScreen} options={{ title: "Chats" }} />
      <ChatStack.Screen name="ChatRoom" component={ChatRoomScreen} options={{ title: "Chat" }} />
    </ChatStack.Navigator>
  );
}

export default function MainTabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Camera" component={CameraScreen} />
      <Tab.Screen name="Chats" component={ChatStackScreen} />
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}