import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen'; // Make sure the H and S are capital
import DoctorDetailsScreen from '../screens/DoctorDetailsScreen'; // Double check this name
import AIScreen from '../screens/AIScreen';
import PharmacyScreen from '../screens/PharmacyScreen';

const Stack = createNativeStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
<Stack.Screen name="AI" component={AIScreen} />
<Stack.Screen name="Pharmacy" component={PharmacyScreen} />

    </Stack.Navigator>
  );
};

export default HomeStack; // THIS LINE IS CRUCIAL