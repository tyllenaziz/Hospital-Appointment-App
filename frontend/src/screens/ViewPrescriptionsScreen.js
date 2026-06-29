import React, { useState, useEffect, useContext } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Text, Card, List, Avatar, ActivityIndicator, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const ViewPrescriptionsScreen = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPrescriptions = async () => {
    try {
      const res = await API.get(`/prescriptions/patient/${user.user.id}`);
      setPrescriptions(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <IconButton icon="arrow-left" onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>My Prescriptions</Text>
      </View>

      {loading ? (
        <ActivityIndicator color="#0EBE7E" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={prescriptions}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              {/* Updated Card.Title with Optional Chaining and Fallback */}
              <Card.Title
                title={item.doctorId?.name ? `Dr. ${item.doctorId.name}` : "Doctor Name Unknown"}
                subtitle={new Date(item.date).toLocaleDateString()}
                left={(props) => (
                  <Avatar.Icon 
                    {...props} 
                    icon="pill" 
                    style={{backgroundColor: '#E1F5EC'}} 
                    color="#0EBE7E" 
                  />
                )}
              />
              
              <Card.Content>
                <Text style={styles.notesLabel}>Doctor's Notes:</Text>
                <Text style={styles.notesText}>{item.notes || "No additional notes."}</Text>
                
                <View style={styles.medicineList}>
                  {item.medicines.map((med, index) => (
                    <List.Item
                      key={index}
                      title={med.name}
                      description={`${med.dosage} - ${med.frequency}`}
                      left={props => <List.Icon {...props} icon="pill" />}
                      style={styles.medItem}
                    />
                  ))}
                </View>
              </Card.Content>
            </Card>
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <IconButton icon="clipboard-text-off" size={60} iconColor="#ccc" />
              <Text style={{color: 'gray'}}>No prescriptions found.</Text>
            </View>
          }
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchPrescriptions} />
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 10 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 10 },
  card: { margin: 15, borderRadius: 15, backgroundColor: '#fff', elevation: 3 },
  notesLabel: { fontWeight: 'bold', marginTop: 10, color: '#333' },
  notesText: { color: '#677294', marginBottom: 15, fontStyle: 'italic' },
  medicineList: { borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10 },
  medItem: { paddingVertical: 0 },
  empty: { alignItems: 'center', marginTop: 100 }
});

export default ViewPrescriptionsScreen;