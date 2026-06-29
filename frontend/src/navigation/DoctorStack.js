import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DoctorDashboard from '../screens/DoctorDashboard';
import WritePrescriptionScreen from '../screens/WritePrescriptionScreen';

const Stack = createNativeStackNavigator();

const DoctorStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DocHome" component={DoctorDashboard} />
      <Stack.Screen name="WritePrescription" component={WritePrescriptionScreen} />
    </Stack.Navigator>
  );
};

export default DoctorStack;