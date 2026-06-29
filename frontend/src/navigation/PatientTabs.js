import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import HomeStack from './HomeStack';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import ProfileStack from './ProfileStack'; // 1. Change this import

const Tab = createBottomTabNavigator();

const PatientTabs = () => {
  return (
    <Tab.Navigator 
      screenOptions={{ 
        headerShown: false,
        tabBarActiveTintColor: '#0EBE7E',
      }}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeStack} 
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="home" color={color} size={28} />,
        }}
      />
      
      <Tab.Screen 
        name="Appointments" 
        component={AppointmentsScreen} 
        options={{
          tabBarLabel: 'Bookings',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="calendar-check" color={color} size={26} />,
        }}
      />

      <Tab.Screen 
        name="ProfileTab" // 2. Change this name
        component={ProfileStack} // 3. Use the ProfileStack here
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account-circle" color={color} size={26} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default PatientTabs;