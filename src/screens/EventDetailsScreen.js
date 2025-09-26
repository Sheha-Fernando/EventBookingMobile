import React, { useState } from "react";
import { View, Text, Image, Button, ScrollView, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker"; // Correct import

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState("Regular");

  const handleBookNow = () => {
    const bookingData = {
      eventId: event.id,
      qty: quantity,
      category,
    };
    navigation.navigate("BookingConfirmation", { bookingData });
  };

  return (
    <ScrollView style={{ padding: 10, backgroundColor: "#f9f9f9" }}>
      {/* ✅ Local image handling */}
      <Image source={event.image} style={styles.image} />

      <Text style={styles.title}>{event.name}</Text>
      <Text>{event.date} | {event.time}</Text>
      <Text style={styles.description}>{event.description}</Text>
      <Text style={styles.price}>Price: LKR {event.price}</Text>

      {/* Ticket Quantity */}
      <View style={styles.optionContainer}>
        <Text style={styles.optionLabel}>Quantity:</Text>
        <Picker
          selectedValue={quantity}
          style={{ height: 50, width: 150 }}
          onValueChange={(itemValue) => setQuantity(itemValue)}
        >
          {[...Array(10).keys()].map(i => (
            <Picker.Item key={i + 1} label={`${i + 1}`} value={i + 1} />
          ))}
        </Picker>
      </View>

      {/* Category selection */}
      <View style={styles.optionContainer}>
        <Text style={styles.optionLabel}>Category:</Text>
        <Picker
          selectedValue={category}
          style={{ height: 50, width: 200 }}
          onValueChange={(itemValue) => setCategory(itemValue)}
        >
          <Picker.Item label="Regular" value="Regular" />
          <Picker.Item label="VIP" value="VIP" />
        </Picker>
      </View>

      <View style={{ marginVertical: 20 }}>
        <Button title="Book Now" color="#0052cc" onPress={handleBookNow} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: { width: "100%", height: 200, borderRadius: 8, marginBottom: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 10, color: "#222" },
  description: { fontSize: 16, marginVertical: 10, color: "#555" },
  price: { fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#0052cc" },
  optionContainer: { marginVertical: 10 },
  optionLabel: { fontSize: 16, marginBottom: 6, fontWeight: "bold", color: "#222" },
});