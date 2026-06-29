import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, IconButton, Card } from 'react-native-paper';
import API from '../services/api';

const WritePrescriptionScreen = ({ route, navigation }) => {
  const { appointment } = route.params; // We pass the appointment info here
  const [medName, setMedName] = useState('');
  const [dosage, setDosage] = useState('');
  const [medicines, setMedicines] = useState([]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  // 1. Improved Add Function (Updated)
  const addMedicine = () => {
    if (!medName || !dosage) return Alert.alert("Error", "Enter name and dosage");
    
    const newMed = { 
      name: medName, 
      dosage: dosage, 
      frequency: "As directed", 
      duration: "7 days" 
    };

    setMedicines([...medicines, newMed]); // Adds new med to the existing list
    setMedName(''); // Clears input
    setDosage('');  // Clears input
  };

  const handleSubmit = async () => {
    if (medicines.length === 0) return Alert.alert("Error", "Add at least one medicine");
    setLoading(true);
    try {
      await API.post('/prescriptions/create', {
        appointmentId: appointment._id,
        patientId: appointment.patientId._id,
        doctorId: appointment.doctorId,
        medicines,
        notes
      });
      Alert.alert("Success", "Prescription sent to patient!");
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", "Failed to send prescription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <IconButton icon="arrow-left" onPress={() => navigation.goBack()} />
        <Text style={styles.title}>Write Prescription</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Patient: {appointment.patientId.name}</Text>
        
        <View style={styles.inputRow}>
          <TextInput 
            label="Med Name" 
            value={medName} 
            onChangeText={setMedName} 
            mode="outlined" 
            style={{flex: 2, marginRight: 5}} 
          />
          <TextInput 
            label="Dosage" 
            value={dosage} 
            onChangeText={setDosage} 
            mode="outlined" 
            style={{flex: 1}} 
          />
          <IconButton 
            icon="plus-circle" 
            iconColor="#0EBE7E" 
            size={30} 
            onPress={addMedicine} 
          />
        </View>

        {/* 2. Updated Display Section (Right after Input Row) */}
        <View style={{marginVertical: 10}}>
          <Text style={{fontWeight: 'bold', marginBottom: 5}}>Medicines Added:</Text>
          {medicines.map((m, index) => (
            <Card key={index} style={{marginBottom: 8, backgroundColor: '#f9f9f9'}}>
               <Card.Content style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                  <Text>{m.name} ({m.dosage})</Text>
                  <IconButton 
                    icon="delete" 
                    size={20} 
                    iconColor="red" 
                    onPress={() => {
                       const updated = medicines.filter((_, i) => i !== index);
                       setMedicines(updated);
                    }} 
                  />
               </Card.Content>
            </Card>
          ))}
        </View>

        <TextInput 
          label="General Notes" 
          multiline 
          numberOfLines={4} 
          mode="outlined" 
          value={notes} 
          onChangeText={setNotes} 
          style={styles.notes} 
        />

        <Button 
          mode="contained" 
          onPress={handleSubmit} 
          loading={loading} 
          style={styles.btn}
        >
          Finish & Send
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 40 },
  title: { fontSize: 20, fontWeight: 'bold' },
  form: { padding: 20 },
  label: { fontSize: 16, marginBottom: 20, color: '#677294' },
  inputRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  notes: { marginTop: 20, marginBottom: 20 },
  btn: { backgroundColor: '#0EBE7E', padding: 5 }
});

export default WritePrescriptionScreen;