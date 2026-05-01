// ============================================
// EVENT DETAIL SCREEN - screens/EventDetailScreen.js
// ============================================
// Shows full event details and RSVP option

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../services/api';

export default function EventDetailScreen({ route, navigation }) {
  const { eventId } = route.params;
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rsvpStatus, setRsvpStatus] = useState(null);

  useEffect(() => {
    fetchEventDetail();
  }, []);

  const fetchEventDetail = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await fetch(`${API_URL}/events/${eventId}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await response.json();
      setEvent(data);
    } catch (error) {
      console.log('Error fetching event:', error);
      Alert.alert('Error', 'Could not load event details');
    } finally {
      setLoading(false);
    }
  };

  const handleRSVP = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await fetch(`${API_URL}/rsvps`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          eventId,
          status: 'going',
        }),
      });

      if (response.ok) {
        setRsvpStatus('going');
        Alert.alert('Success', 'You\'re going!');
      } else {
        Alert.alert('Error', 'Could not RSVP');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.container}>
        <Text>Event not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.club}>{event.club}</Text>

      <View style={styles.section}>
        <Text style={styles.label}>📍 Location</Text>
        <Text style={styles.value}>{event.locationName}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>🕐 Time</Text>
        <Text style={styles.value}>
          {new Date(event.startTime).toLocaleString()}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>📝 Description</Text>
        <Text style={styles.value}>{event.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>👥 Going</Text>
        <Text style={styles.value}>{event.rsvpCount} people</Text>
      </View>

      {!rsvpStatus && (
        <TouchableOpacity style={styles.rsvpButton} onPress={handleRSVP}>
          <Text style={styles.rsvpButtonText}>RSVP Going ✓</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  club: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  value: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  rsvpButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  rsvpButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});