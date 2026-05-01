// ============================================
// MAP SCREEN - screens/MapScreen.js
// ============================================
// Shows events on interactive map

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { API_URL } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MapScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNearbyEvents();
  }, []);

  // ============================================
  // FETCH EVENTS NEAR USER
  // ============================================
  const fetchNearbyEvents = async () => {
    try {
      // For MVP, use UBC coordinates
      // Later: get actual user location via geolocation
      const lat = 49.2606;
      const lng = -123.2460;

      const token = await AsyncStorage.getItem('userToken');
      const response = await fetch(
        `${API_URL}/events/nearby?lat=${lat}&lng=${lng}&distance=10000`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );

      const data = await response.json();
      setEvents(data);
      setUserLocation({ latitude: lat, longitude: lng });
    } catch (error) {
      console.log('Error fetching nearby events:', error);
    } finally {
      setLoading(false);
    }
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
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 49.2606,
          longitude: -123.2460,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* User location marker */}
        {userLocation && (
          <Marker
            coordinate={userLocation}
            title="You"
            pinColor="blue"
          />
        )}

        {/* Event markers */}
        {events.map((event) => (
          <Marker
            key={event._id}
            coordinate={{
              latitude: event.location.coordinates[1],
              longitude: event.location.coordinates[0],
            }}
            title={event.title}
            pinColor="red"
          >
            <Callout onPress={() => navigation.navigate('EventDetail', { eventId: event._id })}>
              <View style={styles.callout}>
                <Text style={styles.calloutTitle}>{event.title}</Text>
                <Text style={styles.calloutText}>{event.locationName}</Text>
                <Text style={{ color: '#007AFF', marginTop: 5 }}>Tap for details</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  callout: {
    width: 200,
    padding: 10,
  },
  calloutTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  calloutText: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
});