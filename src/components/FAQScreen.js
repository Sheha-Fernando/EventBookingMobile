import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";

export default function FAQScreen() {
  const [openIndex, setOpenIndex] = useState(null);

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

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Frequently Asked Questions</Text>

      {faqs.map((faq, index) => (
        <View key={index} style={[styles.item, openIndex === index && styles.itemOpen]}>
          <TouchableOpacity onPress={() => toggleFAQ(index)} style={styles.questionContainer}>
            <Text style={styles.question}>{faq.question}</Text>
            <Text style={styles.icon}>{openIndex === index ? "−" : "+"}</Text>
          </TouchableOpacity>
          {openIndex === index && <Text style={styles.answer}>{faq.answer}</Text>}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#222",
  },
  item: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  itemOpen: {
    borderColor: "#007bff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  questionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  question: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    flex: 1,
    paddingRight: 10,
  },
  icon: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#007bff",
  },
  answer: {
    marginTop: 12,
    fontSize: 16,
    color: "#555",
    lineHeight: 22,
  },
});