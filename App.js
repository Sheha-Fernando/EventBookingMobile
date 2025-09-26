// App.js
import React from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";

// Screens
import HomeScreen from "./src/screens/HomeScreen";
import ExploreEventsScreen from "./src/screens/ExploreEventsScreen";
import EventCategoryScreen from "./src/screens/EventCategoryScreen";
import EventDetailsScreen from "./src/screens/EventDetailsScreen";
import BookingConfirmationScreen from "./src/screens/BookingConfirmationScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import AdminScreen from "./src/screens/AdminScreen";
import AboutUsScreen from "./src/screens/AboutUsScreen";
import ContactUsScreen from "./src/screens/ContactUsScreen";
import PricingScreen from "./src/screens/PricingScreen";

// Components
import Navbar from "./src/components/Navbar";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            header: (props) => <Navbar {...props} />, // ✅ custom navbar for all screens
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="ExploreEvents" component={ExploreEventsScreen} />
          <Stack.Screen name="EventCategory" component={EventCategoryScreen} />
          <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
          <Stack.Screen
            name="BookingConfirmation"
            component={BookingConfirmationScreen}
          />
          {/* ✅ Make names match what Navbar expects */}
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Admin" component={AdminScreen} />
          <Stack.Screen name="AboutUs" component={AboutUsScreen} />
          <Stack.Screen name="ContactUs" component={ContactUsScreen} />
          <Stack.Screen name="Pricing" component={PricingScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f9f9f9" },
});