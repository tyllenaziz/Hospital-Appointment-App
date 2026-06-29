import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import DoctorStack from './DoctorStack'; // Import the stack we created

const Tab = createBottomTabNavigator();

const DoctorTabs = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#0EBE7E' }}>
      <Tab.Screen 
        name="DashboardTab" 
        component={DoctorStack} // USE THE STACK HERE
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="view-dashboard" color={color} size={26} />,
        }}
      />
      {/* Other tabs can go here */}
    </Tab.Navigator>
  );
};

export default DoctorTabs;