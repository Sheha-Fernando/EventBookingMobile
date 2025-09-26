import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import EventCard from "../components/EventCard";
import { fetchEvents } from "../services/api";
import Footer from "../components/Footer";

export default function HomeScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState([]);
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How can I book an event ticket?",
      answer:
        "Simply browse the events, select the one you like, and click on 'Book Now'. Follow the steps to confirm your booking.",
    },
    {
      question: "Can I cancel or get a refund?",
      answer:
        "Yes, cancellations are allowed up to 48 hours before the event. Refunds will be processed within 7 business days.",
    },
    {
      question: "Do I need to print my ticket?",
      answer:
        "No, you can show the digital ticket (QR code) from your mobile device at the event entrance.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "We accept credit/debit cards, mobile payments, and online banking. Cash is not accepted for online bookings.",
    },
  ];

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
      const filtered = events.filter((e) =>
        e.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredEvents(filtered);
    }
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0052cc" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      {/* Header */}
      <Text style={styles.header}>Discover Amazing Events 🎉</Text>
      <Text style={styles.subHeader}>
        Concerts, movies, sports, and more — all in one place.
      </Text>

      {/* Search */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search events..."
        value={search}
        onChangeText={handleSearch}
      />

      {/* Event List */}
      {filteredEvents.length > 0 ? (
        filteredEvents.map((item) => (
          <EventCard
            key={item.id}
            event={item}
            onPress={() => navigation.navigate("EventDetails", { event: item })}
          />
        ))
      ) : (
        <Text style={styles.noEvents}>No events found.</Text>
      )}

      {/* FAQ Section */}
      <View style={styles.faqContainer}>
        <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
        {faqs.map((faq, index) => (
          <View
            key={index}
            style={[styles.faqItem, openFAQ === index && styles.faqItemOpen]}
          >
            <TouchableOpacity
              onPress={() => toggleFAQ(index)}
              style={styles.faqQuestionContainer}
            >
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqIcon}>{openFAQ === index ? "−" : "+"}</Text>
            </TouchableOpacity>
            {openFAQ === index && <Text style={styles.faqAnswer}>{faq.answer}</Text>}
          </View>
        ))}
      </View>

      {/* Footer */}
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", paddingHorizontal: 16 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { fontSize: 22, fontWeight: "bold", marginTop: 20, marginBottom: 6, color: "#222" },
  subHeader: { fontSize: 14, color: "#555", marginBottom: 16 },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  noEvents: { textAlign: "center", marginTop: 40, fontSize: 16, color: "#777" },

  // FAQ Styles
  faqContainer: { marginTop: 30 },
  faqTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 15, color: "#222" },
  faqItem: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  faqItemOpen: {
    borderColor: "#007bff",
  },
  faqQuestionContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  faqQuestion: { fontSize: 16, fontWeight: "600", color: "#333", flex: 1, paddingRight: 10 },
  faqIcon: { fontSize: 20, fontWeight: "bold", color: "#007bff" },
  faqAnswer: { marginTop: 10, fontSize: 15, color: "#555", lineHeight: 22 },
});