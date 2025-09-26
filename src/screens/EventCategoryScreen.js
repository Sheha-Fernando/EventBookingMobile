import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, ActivityIndicator, StyleSheet } from 'react-native';
import EventCard from '../components/EventCard';
import { events } from '../data/events';

export default function EventCategoryScreen({ route, navigation }) {
  const { category } = route.params; // category from navbar
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Filter events by category
    const categoryEvents = events.filter((e) => e.category === category);
    setFilteredEvents(categoryEvents);
    setLoading(false);
  }, [category]);

  // Handle search filter
  const handleSearch = (text) => {
    setSearch(text);
    if (!text) {
      setFilteredEvents(events.filter((e) => e.category === category));
    } else {
      const filtered = events
        .filter((e) => e.category === category)
        .filter((e) => e.name.toLowerCase().includes(text.toLowerCase()));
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
    <View style={styles.container}>
      <Text style={styles.header}>{category} Events</Text>

      <TextInput
        style={styles.searchInput}
        placeholder={`Search ${category} events...`}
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
              onPress={() => navigation.navigate('EventDetails', { event: item })}
            />
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      ) : (
        <Text style={styles.noEvents}>No {category} events found.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', paddingHorizontal: 16 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginVertical: 16, color: '#222' },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  noEvents: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#777' },
});