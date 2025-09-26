import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import Footer from "../components/Footer"; // make sure Footer exists and is imported

export default function AboutUsScreen() {
  const teamMembers = [
    {
      name: "John Doe",
      role: "CEO & Co-Founder",
      image: require("../assets/team-member1.jpg"), // fixed path
    },
    {
      name: "Jane Smith",
      role: "CTO & Co-Founder",
      image: require("../assets/team-member2.jpg"),
    },
    {
      name: "Emily Johnson",
      role: "Lead Designer",
      image: require("../assets/team-member3.jpg"),
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Header */}
      <View style={styles.headerSection}>
        <Text style={styles.title}>About EventBooker</Text>
        <Text style={styles.subtitle}>
          Your trusted partner in seamless event discovery and booking.
        </Text>
      </View>

      {/* Mission */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.sectionText}>
          At EventBooker, we aim to revolutionize the way people discover and
          book events.
        </Text>
      </View>

      {/* Our Story */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Story</Text>
        <Text style={styles.storyItem}>
          2015: EventBooker was founded with the vision to simplify event
          discovery for everyone.
        </Text>
        <Text style={styles.storyItem}>
          2017: Expanded to host international events and integrated online
          ticketing for convenience.
        </Text>
        <Text style={styles.storyItem}>
          2020: Launched a mobile-friendly platform to allow bookings on-the-go.
        </Text>
        <Text style={styles.storyItem}>
          2025: Now serving millions of users worldwide with personalized event
          recommendations.
        </Text>
      </View>

      {/* Team */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Meet the Team</Text>
        {teamMembers.map((member, index) => (
          <View key={index} style={styles.teamCard}>
            <Image source={member.image} style={styles.teamImage} />
            <Text style={styles.teamName}>{member.name}</Text>
            <Text style={styles.teamRole}>{member.role}</Text>
          </View>
        ))}
      </View>

      {/* Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.sectionText}>
          Reach out at{" "}
          <Text style={styles.link}>contact@eventbooker.com</Text>
        </Text>
      </View>

      {/* Footer */}
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", padding: 16 },
  headerSection: { marginBottom: 20 },
  title: { fontSize: 26, fontWeight: "bold", color: "#222" },
  subtitle: { fontSize: 16, color: "#555", marginTop: 4 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 8, color: "#222" },
  sectionText: { fontSize: 14, color: "#555", lineHeight: 20 },
  storyItem: { fontSize: 14, color: "#555", marginBottom: 6 },
  teamCard: {
    alignItems: "center",
    marginVertical: 12,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    elevation: 2,
  },
  teamImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 8 },
  teamName: { fontWeight: "bold", fontSize: 16 },
  teamRole: { fontSize: 14, color: "#555" },
  link: { color: "#0052cc", textDecorationLine: "underline" },
});