// ============================================
// FOOD SCREEN - screens/FoodScreen.js
// ============================================
// Shows leftover food nearby

import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../services/api';

export default function FoodScreen() {
  const [foodPosts, setFoodPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNearbyFood();
  }, []);

  // ============================================
  // FETCH NEARBY FOOD
  // ============================================
  const fetchNearbyFood = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const lat = 49.2606;
      const lng = -123.2460;

      const response = await fetch(
        `${API_URL}/food/nearby?lat=${lat}&lng=${lng}&distance=5000`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );

      const data = await response.json();
      setFoodPosts(data);
    } catch (error) {
      console.log('Error fetching food:', error);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // CLAIM FOOD
  // ============================================
  const handleClaimFood = async (foodId) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await fetch(`${API_URL}/food/${foodId}/claim`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        Alert.alert('Success', 'Food claimed! Head over to pick it up!');
        fetchNearbyFood();  // Refresh list
      } else {
        Alert.alert('Error', 'Could not claim food');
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

  return (
    <View style={styles.container}>
      <FlatList
        data={foodPosts}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.image && (
              <Image source={{ uri: item.image }} style={styles.image} />
            )}
            
            <View style={styles.content}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.quantity}>Qty: {item.quantity}</Text>
              <Text style={styles.location}>📍 {item.locationName}</Text>
              <Text style={styles.time}>
                ⏰ Available until {new Date(item.availableUntil).toLocaleTimeString()}
              </Text>

              {item.claimed ? (
                <Text style={styles.claimedText}>Already claimed</Text>
              ) : (
                <TouchableOpacity
                  style={styles.claimButton}
                  onPress={() => handleClaimFood(item._id)}
                >
                  <Text style={styles.claimButtonText}>Claim Food 🙌</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 120,
  },
  content: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  quantity: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  location: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 5,
  },
  time: {
    fontSize: 13,
    color: '#999',
    marginBottom: 12,
  },
  claimButton: {
    backgroundColor: '#2ecc71',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  claimButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  claimedText: {
    color: '#ccc',
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
});