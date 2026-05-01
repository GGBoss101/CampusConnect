// ============================================
// HOME SCREEN - screens/HomeScreen.js
// ============================================
// Displays feed of upcoming events

import React, { useState, useEffect } from 'react';
import { 
  View, 
  FlatList, 
  StyleSheet, 
  RefreshControl,
  ActivityIndicator 
} from 'react-native';
import { API_URL } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EventCard from '../components/EventCard';

export default function HomeScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch events when screen loads
  useEffect(() => {
    fetchEvents();
  }, []);

  // ============================================
  // FETCH EVENTS FROM BACKEND
  // ============================================
  const fetchEvents = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      
      // Get all future events
      const response = await fetch(`${API_URL}/events`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.log('Error fetching events:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Pull-to-refresh functionality
  const onRefresh = () => {
    setRefreshing(true);
    fetchEvents();
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Event list */}
      <FlatList
        data={events}
        keyExtractor={(item) => item._id}  // Unique key for each event
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onPress={() => navigation.navigate('EventDetail', { eventId: item._id })}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ padding: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});