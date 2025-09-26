import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
  StyleSheet,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Footer from '../components/Footer'; // make sure Footer is imported

export default function ContactUsScreen() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    Alert.alert(
      'Message Sent',
      "Thank you for reaching out! We'll get back to you shortly."
    );
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View style={styles.headerSection}>
        <Text style={styles.header}>Contact Us</Text>
        <Text style={styles.subHeader}>
          We'd love to hear from you. Reach out to us anytime!
        </Text>
      </View>

      {/* Contact Form */}
      <View style={styles.formSection}>
        <TextInput
          style={styles.input}
          placeholder="Your Name"
          value={formData.name}
          onChangeText={(text) => handleChange('name', text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Your Email"
          keyboardType="email-address"
          value={formData.email}
          onChangeText={(text) => handleChange('email', text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Subject"
          value={formData.subject}
          onChangeText={(text) => handleChange('subject', text)}
        />
        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Your Message"
          multiline
          value={formData.message}
          onChangeText={(text) => handleChange('message', text)}
        />
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Send Message</Text>
        </TouchableOpacity>
      </View>

      {/* Contact Info */}
      <View style={styles.infoSection}>
        <Text style={styles.infoHeader}>Our Contact Details</Text>
        <Text style={styles.infoText}>
          Email:{' '}
          <Text
            style={styles.link}
            onPress={() => Linking.openURL('mailto:contact@eventbooker.com')}
          >
            contact@eventbooker.com
          </Text>
        </Text>
        <Text style={styles.infoText}>Phone: +94 77 123 4567</Text>
        <Text style={styles.infoText}>
          Address: 123 Event Street, Colombo, Sri Lanka
        </Text>

        {/* Social Links */}
        <View style={styles.socialLinks}>
          <Text
            style={styles.link}
            onPress={() => Linking.openURL('https://www.facebook.com')}
          >
            Facebook
          </Text>
          <Text style={styles.separator}>|</Text>
          <Text
            style={styles.link}
            onPress={() => Linking.openURL('https://www.twitter.com')}
          >
            Twitter
          </Text>
          <Text style={styles.separator}>|</Text>
          <Text
            style={styles.link}
            onPress={() => Linking.openURL('https://www.linkedin.com')}
          >
            LinkedIn
          </Text>
        </View>
      </View>

      {/* Map */}
      <View style={styles.mapSection}>
        <Text style={styles.infoHeader}>Our Location</Text>
        <View style={styles.mapContainer}>
          <WebView
            source={{
              uri:
                'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.0000000000005!2d79.8612!3d6.9271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2595f00000001%3A0x0000000000000000!2sColombo%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1680000000000',
            }}
            style={{ flex: 1 }}
          />
        </View>
      </View>

      {/* Footer */}
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: { flex: 1, backgroundColor: '#f9f9f9' },
  container: { padding: 16, paddingBottom: 40 },

  headerSection: { marginVertical: 20 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#222' },
  subHeader: { fontSize: 14, color: '#555', marginTop: 8 },

  formSection: { marginVertical: 20 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#0052cc',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

  infoSection: { marginVertical: 20 },
  infoHeader: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#222' },
  infoText: { fontSize: 14, marginBottom: 6, color: '#555' },
  link: { color: '#0052cc', textDecorationLine: 'underline' },
  socialLinks: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  separator: { marginHorizontal: 6, color: '#555' },

  mapSection: { marginVertical: 20 },
  mapContainer: { height: 300, borderRadius: 10, overflow: 'hidden' },
});