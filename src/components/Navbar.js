import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Navbar() {
  const navigation = useNavigation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navigateTo = (screen, params = {}) => {
    setMenuOpen(false);
    setDropdownOpen(false);
    navigation.navigate(screen, params);
  };

  return (
    <View style={styles.navbarContainer}>
      <Text style={styles.logo} onPress={() => navigateTo("Home")}>
        EventBooker
      </Text>

      <TouchableOpacity style={styles.hamburger} onPress={() => setMenuOpen(!menuOpen)}>
        <Text style={styles.hamburgerText}>☰</Text>
      </TouchableOpacity>

      {menuOpen && (
        <ScrollView style={styles.menu}>
          <TouchableOpacity onPress={() => navigateTo("Home")} style={styles.menuItem}>
            <Text style={styles.menuText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigateTo("ExploreEvents")} style={styles.menuItem}>
            <Text style={styles.menuText}>Explore</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setDropdownOpen(!dropdownOpen)} style={styles.menuItem}>
            <Text style={styles.menuText}>Events {dropdownOpen ? "▲" : "▼"}</Text>
          </TouchableOpacity>
          {dropdownOpen && (
            <View style={styles.dropdown}>
              <TouchableOpacity
                onPress={() => navigateTo("EventCategory", { category: "Concerts" })}
                style={styles.dropdownItem}
              >
                <Text style={styles.menuText}>Concerts</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigateTo("EventCategory", { category: "Movies" })}
                style={styles.dropdownItem}
              >
                <Text style={styles.menuText}>Movies</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigateTo("EventCategory", { category: "Conferences" })}
                style={styles.dropdownItem}
              >
                <Text style={styles.menuText}>Conferences</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigateTo("EventCategory", { category: "Sports" })}
                style={styles.dropdownItem}
              >
                <Text style={styles.menuText}>Sports</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity onPress={() => navigateTo("Pricing")} style={styles.menuItem}>
            <Text style={styles.menuText}>Pricing</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigateTo("AboutUs")} style={styles.menuItem}>
            <Text style={styles.menuText}>About Us</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigateTo("ContactUs")} style={styles.menuItem}>
            <Text style={styles.menuText}>Contact Us</Text>
          </TouchableOpacity>

          {/* ✅ New Auth Links */}
          <TouchableOpacity onPress={() => navigateTo("LoginScreen")} style={styles.menuItem}>
            <Text style={styles.menuText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigateTo("RegisterScreen")} style={styles.menuItem}>
            <Text style={styles.menuText}>Sign Up</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  navbarContainer: {
    width: "100%",
    backgroundColor: "#0052cc",
    paddingVertical: 12,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  hamburger: { padding: 8 },
  hamburgerText: { fontSize: 28, color: "#fff" },
  menu: {
    position: "absolute",
    top: 60,
    right: 0,
    width: 220,
    backgroundColor: "#0052cc",
    borderRadius: 6,
    padding: 12,
    zIndex: 999,
  },
  menuItem: { paddingVertical: 10 },
  menuText: { color: "#fff", fontSize: 16 },
  dropdown: { paddingLeft: 10 },
  dropdownItem: { paddingVertical: 8 },
});