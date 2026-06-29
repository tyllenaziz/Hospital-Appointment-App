import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import { AuthProvider, AuthContext } from './src/context/AuthContext';

// Import our three main navigation stacks
import AuthStack from './src/navigation/AuthStack';
import PatientTabs from './src/navigation/PatientTabs';
import DoctorTabs from './src/navigation/DoctorTabs';

function RootNavigation() {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      {/* 1. If not logged in, show Auth (Login/Register) */}
      {!user ? (
        <AuthStack />
      ) : (
        /* 2. If logged in, check the role */
        user.user.role === 'doctor' ? (
          <DoctorTabs />
        ) : (
          <PatientTabs />
        )
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PaperProvider>
        <RootNavigation />
      </PaperProvider>
    </AuthProvider>
  );
}