import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Footer() {
  const navigation = useNavigation();

  const navigateTo = (screen) => {
    navigation.navigate(screen);
  };

  return (
    <View style={styles.footer}>
      {/* Top Sections */}
      <View style={styles.topContainer}>
        {/* Company Info */}
        <View style={styles.section}>
          <Text style={styles.heading}>EventBooker</Text>
          <Text style={styles.text}>
            Your all-in-one platform for booking concerts, movies, conferences,
            and sports events. Making ticketing simple and secure.
          </Text>
        </View>

        {/* Quick Links */}
        <View style={styles.section}>
          <Text style={styles.heading}>Quick Links</Text>
          <TouchableOpacity onPress={() => navigateTo("Home")}>
            <Text style={styles.link}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigateTo("ExploreEvents")}>
            <Text style={styles.link}>Explore</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigateTo("Pricing")}>
            <Text style={styles.link}>Pricing</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigateTo("AboutUs")}>
            <Text style={styles.link}>About Us</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigateTo("ContactUs")}>
            <Text style={styles.link}>Contact Us</Text>
          </TouchableOpacity>
        </View>

        {/* Social Media */}
        <View style={styles.section}>
          <Text style={styles.heading}>Follow Us</Text>
          <View style={styles.socialContainer}>
            <TouchableOpacity onPress={() => navigateTo("Home")}>
              <FontAwesome name="facebook-square" size={28} color="#bbb" style={styles.icon} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigateTo("Home")}>
              <FontAwesome name="twitter" size={28} color="#bbb" style={styles.icon} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigateTo("Home")}>
              <FontAwesome name="instagram" size={28} color="#bbb" style={styles.icon} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigateTo("Home")}>
              <FontAwesome name="linkedin" size={28} color="#bbb" style={styles.icon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <Text style={styles.bottomText}>
          © {new Date().getFullYear()} EventBooker. All Rights Reserved.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#222",
    paddingVertical: 25,
    paddingHorizontal: 20,
  },
  topContainer: {
    flexDirection: "column",
    gap: 20,
  },
  section: {
    marginBottom: 15,
  },
  heading: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  text: {
    color: "#eee",
    fontSize: 14,
    lineHeight: 20,
  },
  link: {
    color: "#bbb",
    fontSize: 14,
    marginBottom: 6,
  },
  socialContainer: {
    flexDirection: "row",
    gap: 15,
    marginTop: 5,
  },
  icon: {
    marginRight: 10,
  },
  bottomBar: {
    borderTopWidth: 1,
    borderTopColor: "#444",
    paddingTop: 15,
    marginTop: 15,
    alignItems: "center",
  },
  bottomText: {
    color: "#aaa",
    fontSize: 12,
  },
});