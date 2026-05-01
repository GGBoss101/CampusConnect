// ============================================
// CREATE EVENT SCREEN - screens/CreateEventScreen.js
// ============================================
// Form to create new events

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Picker,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../services/api';

export default function CreateEventScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('social');
  const [locationName, setLocationName] = useState('');
  const [club, setClub] = useState('');
  const [startTime, setStartTime] = useState('');
  const [loading, setLoading] = useState(false);

  // ============================================
  // CREATE EVENT
  // ============================================
  const handleCreateEvent = async () => {
    if (!title || !locationName || !startTime) {
      Alert.alert('Error', 'Please fill required fields');
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');

      // For MVP, use UBC coordinates
      const response = await fetch(`${API_URL}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          category,
          locationName,
          club,
          location: {
            latitude: 49.2606,
            longitude: -123.2460,
          },
          startTime: new Date(startTime).toISOString(),
          endTime: new Date(new Date(startTime).getTime() + 2 * 60 * 60000).toISOString(),
        }),
      });

      if (response.ok) {
        Alert.alert('Success', 'Event created!');
        // Reset form
        setTitle('');
        setDescription('');
        setLocationName('');
        setClub('');
        setStartTime('');
      } else {
        Alert.alert('Error', 'Failed to create event');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Create Event</Text>

      <TextInput
        style={styles.input}
        placeholder="Event Title *"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      <Picker
        selectedValue={category}
        onValueChange={setCategory}
        style={styles.picker}
      >
        <Picker.Item label="Social" value="social" />
        <Picker.Item label="Academic" value="academic" />
        <Picker.Item label="Sports" value="sports" />
        <Picker.Item label="Food" value="food" />
        <Picker.Item label="Networking" value="networking" />
      </Picker>

      <TextInput
        style={styles.input}
        placeholder="Location Name *"
        value={locationName}
        onChangeText={setLocationName}
      />

      <TextInput
        style={styles.input}
        placeholder="Club Name (optional)"
        value={club}
        onChangeText={setClub}
      />

      <TextInput
        style={styles.input}
        placeholder="Start Time (YYYY-MM-DD HH:mm) *"
        value={startTime}
        onChangeText={setStartTime}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleCreateEvent}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Creating...' : 'Create Event'}
        </Text>
      </TouchableOpacity>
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
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});