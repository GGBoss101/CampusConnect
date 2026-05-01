// ============================================
// EVENT CARD COMPONENT - components/EventCard.js
// ============================================
// Reusable card showing event preview

import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image 
} from 'react-native';

export default function EventCard({ event, onPress }) {
  // Format date nicely
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      
      {/* Event image */}
      {event.image && (
        <Image 
          source={{ uri: event.image }} 
          style={styles.image}
        />
      )}

      {/* Event info */}
      <View style={styles.info}>
        <Text style={styles.title}>{event.title}</Text>
        
        <Text style={styles.club}>{event.club}</Text>
        
        <Text style={styles.location}>📍 {event.locationName}</Text>
        
        <Text style={styles.time}>🕐 {formatDate(event.startTime)}</Text>
        
        {/* RSVP count */}
        <Text style={styles.rsvp}>{event.rsvpCount} people going</Text>
      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,  // Android shadow
    shadowColor: '#000',  // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  image: {
    width: '100%',
    height: 150,
  },
  info: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  club: {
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
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
  },
  rsvp: {
    fontSize: 13,
    color: '#2ecc71',
    fontWeight: '600',
  },
});