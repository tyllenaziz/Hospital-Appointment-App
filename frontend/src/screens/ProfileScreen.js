import React, { useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Avatar, List } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';

const ProfileScreen = ({ navigation }) => { 
  const { user, logout } = useContext(AuthContext);
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Avatar.Icon size={80} icon="account" style={{backgroundColor: '#0EBE7E'}} />
        <Text style={styles.name}>{user?.user?.name}</Text>
        <Text style={styles.email}>{user?.user?.email}</Text>
      </View>

      <View style={styles.menu}>
  {/* Medical Records Link */}
  <List.Item 
    title="Medical Records" 
    description="Blood group, allergies, weight"
    left={props => <List.Icon {...props} icon="file-medical" color="#0EBE7E" />} 
    right={props => <List.Icon {...props} icon="chevron-right" />}
    onPress={() => navigation.navigate('MedicalProfile')} 
  />

  {/* Settings Link */}
  <List.Item 
    title="Settings" 
    left={props => <List.Icon {...props} icon="cog" />} 
    right={props => <List.Icon {...props} icon="chevron-right" />}
    onPress={() => console.log('Settings pressed')}
  />
  <List.Item 
  title="My Prescriptions" 
  description="View notes from your doctors"
  left={props => <List.Icon {...props} icon="pill" color="#0EBE7E" />} 
  right={props => <List.Icon {...props} icon="chevron-right" />}
  onPress={() => navigation.navigate('ViewPrescriptions')} 
/>

  {/* Logout Button */}
  <Button 
    mode="outlined" 
    onPress={logout} 
    style={styles.logoutBtn} 
    textColor="red"
  >
    Logout
  </Button>
</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { alignItems: 'center', marginTop: 60, marginBottom: 30 },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 10 },
  email: { color: 'gray' },
  menu: { paddingHorizontal: 20 },
  logoutBtn: { marginTop: 40, borderColor: 'red' }
});

export default ProfileScreen;