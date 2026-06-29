import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView, Image, Alert, TouchableOpacity } from 'react-native';
import { Text, Button, IconButton, Chip } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const DoctorDetailsScreen = ({ route, navigation }) => {
  const { doctor } = route.params;
  const { user } = useContext(AuthContext);
  const [selectedTime, setSelectedTime] = useState(null);
  const [loading, setLoading] = useState(false);

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"];

  const handleBooking = async () => {
    if (!selectedTime) {
      Alert.alert("Wait!", "Please select a time slot first.");
      return;
    }

    setLoading(true);
    try {
      await API.post('/appointments/book', {
        patientId: user.user.id,
        doctorId: doctor._id,
        date: "2024-07-15", // In a real app, we would use a DatePicker
        time: selectedTime
      });

      Alert.alert("Success! 🎉", "Your appointment has been booked.");
      navigation.navigate('HomeMain'); // Go back to home
    } catch (error) {
      Alert.alert("Error", "Could not book appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <IconButton icon="arrow-left" onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Doctor Details</Text>
      </View>

      <View style={styles.profileSection}>
        <Image source={{ uri: doctor.image }} style={styles.image} />
        <Text style={styles.name}>{doctor.name}</Text>
        <Text style={styles.specialty}>{doctor.specialty}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Time Slot</Text>
        <View style={styles.timeContainer}>
          {timeSlots.map((time) => (
            <Chip 
              key={time} 
              selected={selectedTime === time} 
              onPress={() => setSelectedTime(time)}
              style={styles.chip}
              selectedColor="#fff"
              showSelectedCheck={false}
              background={selectedTime === time ? {color: '#0EBE7E'} : {color: '#F0F0F0'}}
            >
              {time}
            </Chip>
          ))}
        </View>
      </View>

      <Button 
        mode="contained" 
        style={styles.bookButton} 
        onPress={handleBooking}
        loading={loading}
        disabled={loading}
      >
        Confirm Booking
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 40 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  profileSection: { alignItems: 'center', padding: 20 },
  image: { width: 120, height: 120, borderRadius: 60, marginBottom: 10 },
  name: { fontSize: 22, fontWeight: 'bold' },
  specialty: { color: '#0EBE7E', fontWeight: 'bold' },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  timeContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { marginRight: 10, marginBottom: 10 },
  bookButton: { margin: 20, backgroundColor: '#0EBE7E', padding: 5 }
});

export default DoctorDetailsScreen;