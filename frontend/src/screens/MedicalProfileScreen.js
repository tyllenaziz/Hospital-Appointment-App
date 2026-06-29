import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, IconButton } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const MedicalProfileScreen = ({ navigation }) => {
  const { user, login } = useContext(AuthContext);
  
  // Initialize state with existing data or empty strings
  const [bloodGroup, setBloodGroup] = useState(user?.user?.medicalProfile?.bloodGroup || '');
  const [allergies, setAllergies] = useState(user?.user?.medicalProfile?.allergies || '');
  const [weight, setWeight] = useState(user?.user?.medicalProfile?.weight || '');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const response = await API.put(`/auth/profile/${user.user.id}`, {
        medicalProfile: { bloodGroup, allergies, weight }
      });
      
      // Update our local "Memory" (Context) with the new data
      login(response.data); 
      
      Alert.alert("Success", "Medical records updated!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Could not update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <IconButton icon="arrow-left" onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Medical Records</Text>
      </View>

      <View style={styles.form}>
        <TextInput label="Blood Group" mode="outlined" value={bloodGroup} onChangeText={setBloodGroup} style={styles.input} placeholder="e.g. O+" />
        <TextInput label="Allergies" mode="outlined" value={allergies} onChangeText={setAllergies} style={styles.input} multiline numberOfLines={3} placeholder="List any allergies..." />
        <TextInput label="Weight (kg)" mode="outlined" value={weight} onChangeText={setWeight} style={styles.input} keyboardType="numeric" />

        <Button mode="contained" onPress={handleUpdate} loading={loading} style={styles.button}>
          Save Records
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 40 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  form: { padding: 20 },
  input: { marginBottom: 15 },
  button: { marginTop: 10, backgroundColor: '#0EBE7E' }
});

export default MedicalProfileScreen;