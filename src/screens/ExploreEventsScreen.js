import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import EventCard from "../components/EventCard";
import Footer from "../components/Footer";
import { fetchEvents } from "../services/api";

export default function ExploreEventsScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents()
      .then((res) => {
        setEvents(res.data);
        setFilteredEvents(res.data);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (text) => {
    setSearch(text);
    if (!text) {
      setFilteredEvents(events);
    } else {
      const filtered = events.filter(
        (e) =>
          e.name.toLowerCase().includes(text.toLowerCase()) ||
          e.location.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredEvents(filtered);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0052cc" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Explore Events</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search by event name or location..."
        value={search}
        onChangeText={handleSearch}
      />

      {filteredEvents.length > 0 ? (
        <FlatList
          data={filteredEvents}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <EventCard
              event={item}
              onPress={() =>
                navigation.navigate("EventDetails", { event: item })
              }
            />
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListFooterComponent={<Footer />}
        />
      ) : (
        <>
          <Text style={styles.noEvents}>No events match your search.</Text>
          <Footer />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", paddingHorizontal: 16, paddingTop: 20 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 15, textAlign: "center", color: "#222" },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  noEvents: { textAlign: "center", marginTop: 40, fontSize: 16, color: "#777" },
});