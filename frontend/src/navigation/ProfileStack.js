import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/ProfileScreen';
import MedicalProfileScreen from '../screens/MedicalProfileScreen';
import ViewPrescriptionsScreen from '../screens/ViewPrescriptionsScreen';

const Stack = createNativeStackNavigator();

const ProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="MedicalProfile" component={MedicalProfileScreen} />
      <Stack.Screen name="ViewPrescriptions" component={ViewPrescriptionsScreen} />
</Stack.Navigator>
  );
};

export default ProfileStack;