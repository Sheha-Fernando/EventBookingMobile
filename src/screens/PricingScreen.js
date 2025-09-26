// src/screens/PricingScreen.js
import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import Footer from "../components/Footer"; // Make sure Footer exists

export default function PricingScreen() {
  const plans = [
    {
      name: "Free",
      price: "0",
      features: ["Browse events", "Create an account", "Save favorite events"],
      buttonText: "Get Started",
    },
    {
      name: "Pro",
      price: "2500", // Approx LKR for $15
      features: [
        "All Free features",
        "Book tickets online",
        "Exclusive VIP discounts",
        "Email reminders",
      ],
      buttonText: "Upgrade",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: [
        "All Pro features",
        "Admin & Organizer dashboard",
        "Priority support",
        "Advanced analytics",
      ],
      buttonText: "Contact Sales",
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Plan</Text>
        <Text style={styles.subtitle}>
          Flexible pricing designed for individuals, teams, and enterprises.
        </Text>
      </View>

      {/* Pricing Cards */}
      <View style={styles.cardsContainer}>
        {plans.map((plan, index) => (
          <View
            key={index}
            style={[
              styles.card,
              plan.featured ? styles.featuredCard : null,
            ]}
          >
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.price}>
              {plan.price === "Custom" ? "Custom" : `LKR ${plan.price}`}{" "}
              {plan.price !== "Custom" && <Text style={styles.perMonth}>/ month</Text>}
            </Text>
            {plan.features.map((feat, i) => (
              <Text key={i} style={styles.featureItem}>• {feat}</Text>
            ))}
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>{plan.buttonText}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Footer */}
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", padding: 16 },

  header: { marginVertical: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#222", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#555" },

  cardsContainer: { marginTop: 10 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
  },
  featuredCard: {
    borderWidth: 2,
    borderColor: "#0052cc",
    backgroundColor: "#e6f0ff",
  },
  planName: { fontSize: 20, fontWeight: "bold", marginBottom: 6, color: "#222" },
  price: { fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#0052cc" },
  perMonth: { fontSize: 14, fontWeight: "normal", color: "#555" },
  featureItem: { fontSize: 14, color: "#555", marginBottom: 4 },

  button: {
    marginTop: 12,
    backgroundColor: "#0052cc",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});