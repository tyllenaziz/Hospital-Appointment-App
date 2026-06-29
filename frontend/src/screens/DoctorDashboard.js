import React, { useState, useEffect, useContext } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Text, Card, Avatar, Button, IconButton, ActivityIndicator } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context'; // Fixes the SafeAreaView warning
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const DoctorDashboard = ({ navigation }) => {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Define the function CLEARLY inside the component
  const fetchDoctorAppointments = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/appointments/doctor/${user.user.id}`);
      setAppointments(res.data);
    } catch (err) {
      console.log("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 2. Call it when the screen loads
  useEffect(() => {
    fetchDoctorAppointments();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome, Doctor</Text>
          <Text style={styles.name}>{user?.user?.name}</Text>
        </View>
        <IconButton icon="logout" onPress={logout} iconColor="red" />
      </View>

      <Text style={styles.sectionTitle}>Today's Appointments</Text>

      {loading && appointments.length === 0 ? (
        <ActivityIndicator color="#0EBE7E" />
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Card.Content style={styles.row}>
                <Avatar.Text 
                    size={50} 
                    label={item.patientId?.name?.substring(0, 2).toUpperCase() || "PT"} 
                    style={{backgroundColor: '#E1F5EC'}} 
                    labelStyle={{color: '#0EBE7E'}}
                />
                <View style={styles.info}>
                  <Text style={styles.patientName}>{item.patientId?.name || "Unknown Patient"}</Text>
                  <Text style={styles.time}>{item.date} | {item.time}</Text>
                </View>
                <Button 
                  mode="contained" 
                  onPress={() => navigation.navigate('WritePrescription', { appointment: item })}
                  style={{backgroundColor: '#0EBE7E'}}
                  labelStyle={{fontSize: 10}}
                >
                  Write Note
                </Button>
              </Card.Content>
            </Card>
          )}
          ListEmptyComponent={<Text style={styles.empty}>No appointments booked yet.</Text>}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchDoctorAppointments} />
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, marginBottom: 30 },
  welcome: { fontSize: 14, color: 'gray' },
  name: { fontSize: 22, fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  card: { marginBottom: 15, borderRadius: 12, backgroundColor: '#fff', elevation: 2 },
  row: { flexDirection: 'row', alignItems: 'center' },
  info: { marginLeft: 15, flex: 1 },
  patientName: { fontSize: 16, fontWeight: 'bold' },
  time: { color: '#0EBE7E', fontSize: 13, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 50, color: 'gray' }
});

export default DoctorDashboard;