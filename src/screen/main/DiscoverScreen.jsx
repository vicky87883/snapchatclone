import React from "react";
import { View, FlatList, StyleSheet, Text } from "react-native";
import FeedCard from "../../components/FeedCard";

const feed = [
  { id: "1", title: "Trending Story 1", subtitle: "Top creator content" },
  { id: "2", title: "Trending Story 2", subtitle: "Latest viral moments" },
  { id: "3", title: "Trending Story 3", subtitle: "New posts for you" },
];

export default function DiscoverScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover</Text>
      <FlatList
        data={feed}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FeedCard title={item.title} subtitle={item.subtitle} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 50, paddingHorizontal: 16 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 16 },
});