import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, Button, Alert, Image } from "react-native";
import Footer from "../components/Footer";
import { getEventById, getUser, addBooking } from "../services/api";

export default function BookingConfirmationScreen({ route, navigation }) {
  const { bookingData } = route.params; // { eventId, qty, category }
  const [event, setEvent] = useState(null);
  const [booking, setBooking] = useState(null);
  const user = getUser();

  useEffect(() => {
    if (!bookingData) return;
    const fetchEvent = async () => {
      try {
        const evt = await getEventById(bookingData.eventId);
        setEvent(evt);
      } catch (err) {
        Alert.alert("Error", "Failed to fetch event details.");
      }
    };
    fetchEvent();
  }, [bookingData]);

  useEffect(() => {
    if (event && bookingData) {
      const makeBooking = async () => {
        try {
          const newBooking = await addBooking({ ...bookingData, user: user.username });
          setBooking(newBooking);
        } catch (err) {
          Alert.alert("Error", "Booking failed. Please try again.");
        }
      };
      makeBooking();
    }
  }, [event, bookingData, user.username]);

  const convertToLKR = (usd) => `LKR ${Math.round(usd * 300).toLocaleString()}`;

  if (!booking || !event) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading booking details...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.heading}>Booking Confirmed!</Text>
      <Text style={styles.subHeading}>
        Thank you, <Text style={styles.bold}>{user.username}</Text>! Your booking for{" "}
        <Text style={styles.bold}>{event.name}</Text> has been confirmed.
      </Text>

      {/* ✅ Show event image (local asset) */}
      <Image source={event.image} style={styles.image} />

      <View style={styles.card}>
        <Text><Text style={styles.bold}>Event:</Text> {event.name}</Text>
        <Text><Text style={styles.bold}>Tickets:</Text> {booking.qty}</Text>
        <Text><Text style={styles.bold}>Category:</Text> {booking.category}</Text>
        <Text><Text style={styles.bold}>Event Date:</Text> {event.date} at {event.time}</Text>
        <Text><Text style={styles.bold}>Location:</Text> {event.location}</Text>
        <Text><Text style={styles.bold}>Price per ticket:</Text> {convertToLKR(event.price)}</Text>
        <Text><Text style={styles.bold}>Total:</Text> {convertToLKR(event.price * booking.qty)}</Text>
        <Text><Text style={styles.bold}>QR Code:</Text> {booking.qr}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Go to Profile"
          color="#0052cc"
          onPress={() => navigation.navigate("Profile")}
        />
      </View>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", padding: 16 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { fontSize: 16, color: "#555" },
  heading: { fontSize: 24, fontWeight: "bold", color: "#0052cc", marginVertical: 20, textAlign: "center" },
  subHeading: { fontSize: 16, color: "#555", marginBottom: 20, textAlign: "center", lineHeight: 22 },
  bold: { fontWeight: "bold", color: "#222" },
  image: { width: "100%", height: 200, borderRadius: 10, marginBottom: 20 },
  card: {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonContainer: { marginBottom: 20 },
});