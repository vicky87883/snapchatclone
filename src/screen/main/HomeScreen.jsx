import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import StoryCard from "../../components/StoryCard";

const stories = [
  { id: "1", name: "Aman" },
  { id: "2", name: "Neha" },
  { id: "3", name: "Rohit" },
  { id: "4", name: "Vikram" },
  { id: "5", name: "Sara" },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Stories</Text>
      <FlatList
        data={stories}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <StoryCard name={item.name} />}
        showsHorizontalScrollIndicator={false}
      />
      <View style={styles.snapBox}>
        <Text style={styles.snapText}>Welcome to SnapClone Home</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 50, paddingHorizontal: 16 },
  heading: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
  snapBox: {
    marginTop: 30,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#f5f5f5",
  },
  snapText: { fontSize: 16, fontWeight: "500" },
});