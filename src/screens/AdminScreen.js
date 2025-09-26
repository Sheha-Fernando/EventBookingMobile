import React from 'react';
import { View, Button, StyleSheet, Text } from 'react-native';

export default function AdminScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Panel</Text>
      <Button title="Manage Events" onPress={() => alert('Manage Events')} />
      <Button title="Manage Bookings" onPress={() => alert('Manage Bookings')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});