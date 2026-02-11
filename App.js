import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text } from 'react-native';

// Screens
import HomeScreen from './screens/HomeScreen';
import BranchesScreen from './screens/BranchesScreen';
import BookingScreen from './screens/BookingScreen';
import EtiquetteScreen from './screens/EtiquetteScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoginScreen from './screens/LoginScreen';
import BranchDetailScreen from './screens/BranchDetailScreen';
import BookingFormScreen from './screens/BookingFormScreen';
import AdminDashboardScreen from './screens/AdminDashboardScreen';
import ManageEtiquetteScreen from './screens/ManageEtiquetteScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Branches') {
            iconName = focused ? 'location' : 'location-outline';
          } else if (route.name === 'Booking') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Etiquette') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'Beranda', headerShown: false }}
      />
      <Tab.Screen 
        name="Branches" 
        component={BranchesScreen} 
        options={{ title: 'Cabang' }}
      />
      <Tab.Screen 
        name="Booking" 
        component={BookingScreen} 
        options={{ title: 'Booking' }}
      />
      <Tab.Screen 
        name="Etiquette" 
        component={EtiquetteScreen} 
        options={{ title: 'Etiket' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ title: 'Profil' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Main" 
          component={MainTabNavigator} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="BranchDetail" 
          component={BranchDetailScreen} 
          options={{ title: 'Detail Cabang' }}
        />
        <Stack.Screen 
          name="BookingForm" 
          component={BookingFormScreen} 
          options={{ title: 'Form Booking' }}
        />
        <Stack.Screen 
          name="AdminDashboard" 
          component={AdminDashboardScreen} 
          options={{ title: 'Dashboard Admin' }}
        />
        <Stack.Screen 
          name="ManageEtiquette" 
          component={ManageEtiquetteScreen} 
          options={{ title: 'Kelola Etiket' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
