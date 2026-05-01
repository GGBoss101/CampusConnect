// ============================================
// MAIN APP ENTRY - app.js
// ============================================
// This is where the React Native app starts

import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import screens
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import FoodScreen from './screens/FoodScreen';
import CreateEventScreen from './screens/CreateEventScreen';
import EventDetailScreen from './screens/EventDetailScreen';

// Create navigation objects
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ============================================
// BOTTOM TAB NAVIGATOR
// ============================================
// Shows at bottom: Home | Map | Food | Create
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#007AFF',  // Blue when active
        tabBarInactiveTintColor: '#888',   // Gray when inactive
      }}
    >
      {/* Home Tab - Shows event feed */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>,
        }}
      />
      
      {/* Map Tab - Shows events on map */}
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
          tabBarLabel: 'Map',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📍</Text>,
        }}
      />
      
      {/* Food Tab - Shows leftover food */}
      <Tab.Screen
        name="Food"
        component={FoodScreen}
        options={{
          tabBarLabel: 'Food',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🍕</Text>,
        }}
      />
      
      {/* Create Tab - New event form */}
      <Tab.Screen
        name="Create"
        component={CreateEventScreen}
        options={{
          tabBarLabel: 'Create',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>➕</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

// ============================================
// MAIN APP COMPONENT
// ============================================
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in when app starts
  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log('Error checking login:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    setIsLoggedIn(false);
  };

  if (loading) {
    return <Text>Loading...</Text>;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* If not logged in, show login screen */}
        {!isLoggedIn ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ animationEnabled: false }}
          />
        ) : (
          /* If logged in, show main tabs */
          <Stack.Screen
            name="MainTabs"
            component={MainTabs}
            options={{ animationEnabled: false }}
          />
        )}

        {/* Event detail modal (appears on top of tabs) */}
        <Stack.Group screenOptions={{ presentation: 'modal' }}>
          <Stack.Screen name="EventDetail" component={EventDetailScreen} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}