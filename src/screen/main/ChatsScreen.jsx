import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import ChatItem from "../../components/ChatItem";

const chatUsers = [
  { id: "1", name: "Aman", lastMessage: "Hey bro!" },
  { id: "2", name: "Neha", lastMessage: "Sent a snap" },
  { id: "3", name: "Sara", lastMessage: "Where are you?" },
];

export default function ChatsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={chatUsers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatItem
            name={item.name}
            message={item.lastMessage}
            onPress={() => navigation.navigate("ChatRoom", { user: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 10 },
});