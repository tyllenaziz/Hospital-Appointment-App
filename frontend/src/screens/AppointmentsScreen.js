import React, { useState, useEffect, useContext } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Text, Card, Avatar, Chip, ActivityIndicator } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const AppointmentsScreen = () => {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const res = await API.get(`/appointments/patient/${user.user.id}`);
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Bookings</Text>

      {loading ? (
        <ActivityIndicator color="#0EBE7E" />
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Card.Content style={styles.cardContent}>
                <Avatar.Image size={50} source={{ uri: item.doctorId?.image }} />
                <View style={{ marginLeft: 15, flex: 1 }}>
                  <Text style={styles.docName}>{item.doctorId?.name}</Text>
                  <Text style={styles.date}>{item.date} at {item.time}</Text>
                </View>
                <Chip textStyle={{fontSize: 10}}>{item.status}</Chip>
              </Card.Content>
            </Card>
          )}
          ListEmptyComponent={<Text style={{textAlign: 'center', marginTop: 20}}>No bookings yet.</Text>}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchAppointments} />}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginTop: 40, marginBottom: 20 },
  card: { marginBottom: 15, borderRadius: 12, backgroundColor: '#fff' },
  cardContent: { flexDirection: 'row', alignItems: 'center' },
  docName: { fontSize: 16, fontWeight: 'bold' },
  date: { color: 'gray', fontSize: 14 }
});

export default AppointmentsScreen;