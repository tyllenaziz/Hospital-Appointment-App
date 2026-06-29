import React, { useContext, useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, RefreshControl } from 'react-native';
import { Text, Searchbar, Avatar, Card, IconButton, ActivityIndicator } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import { MaterialCommunityIcons } from '@expo/vector-icons';
const HomeScreen = ({ navigation }) => {
  const { user, logout } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Function to fetch doctors from MongoDB
  const fetchDoctors = async () => {
    try {
      const res = await API.get('/doctors/all');
      setDoctors(res.data);
    } catch (err) {
      console.log("Error fetching doctors:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDoctors();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0EBE7E']} />
        }
      >
        
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Hello,</Text>
            <Text style={styles.userName}>{user?.user?.name || "Patient"}</Text>
          </View>
          <TouchableOpacity onPress={logout}>
            <Avatar.Image 
              size={50} 
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }} 
            />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <Searchbar
          placeholder="Find a doctor..."
          style={styles.searchBar}
          inputStyle={{ fontSize: 14 }}
        />
{/* AI Banner - Already there */}
<TouchableOpacity style={styles.aiBanner} onPress={() => navigation.navigate('AI')}>
  <View>
    <Text style={styles.aiTitle}>Check your health with AI</Text>
    <Text style={styles.aiSub}>Analyze symptoms instantly</Text>
  </View>
  <IconButton icon="robot" iconColor="#fff" size={30} style={{backgroundColor: 'rgba(255,255,255,0.2)'}} />
</TouchableOpacity>

{/* NEW: Quick Services Section */}
<View style={styles.sectionHeader}>
  <Text style={styles.sectionTitle}>Quick Services</Text>
</View>

<View style={styles.servicesGrid}>
  <TouchableOpacity style={styles.serviceItem} onPress={() => navigation.navigate('Pharmacy')}>
    <View style={[styles.serviceIcon, {backgroundColor: '#E1F5EC'}]}>
      <MaterialCommunityIcons name="pill" size={30} color="#0EBE7E" />
    </View>
    <Text style={styles.serviceLabel}>Pharmacy</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.serviceItem} onPress={() => alert("Lab coming soon")}>
    <View style={[styles.serviceIcon, {backgroundColor: '#FFF4E5'}]}>
      <MaterialCommunityIcons name="test-tube" size={30} color="#FF9A03" />
    </View>
    <Text style={styles.serviceLabel}>Laboratory</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.serviceItem} onPress={() => alert("Emergency called")}>
    <View style={[styles.serviceIcon, {backgroundColor: '#FFE5E5'}]}>
      <MaterialCommunityIcons name="ambulance" size={30} color="#FF4D4D" />
    </View>
    <Text style={styles.serviceLabel}>Emergency</Text>
  </TouchableOpacity>
</View>

{/* RE-INSERT: Specialties with "See All" */}
<View style={styles.sectionHeader}>
  <Text style={styles.sectionTitle}>Specialties</Text>
  <TouchableOpacity onPress={() => alert("All specialties coming soon")}>
    <Text style={{color: '#0EBE7E', fontWeight: 'bold'}}>See All</Text>
  </TouchableOpacity>
</View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
          {['Dental', 'Heart', 'Eye', 'Brain', 'Bone'].map((item, index) => (
            <View key={index} style={styles.categoryItem}>
              <IconButton 
                icon={item === 'Heart' ? 'heart-pulse' : 'medical-bag'} 
                mode="contained" 
                containerColor="#E1F5EC" 
                iconColor="#0EBE7E" 
                size={30} 
              />
              <Text style={styles.categoryLabel}>{item}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Popular Doctors Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Doctors</Text>
        </View>

        {loading ? (
          <ActivityIndicator animating={true} color="#0EBE7E" style={{ marginTop: 20 }} />
        ) : (
          doctors.map((doc) => (
            <TouchableOpacity 
              key={doc._id} 
              onPress={() => navigation.navigate('DoctorDetails', { doctor: doc })}
            >
              <Card style={styles.doctorCard}>
                <Card.Content style={styles.cardContent}>
                  <Avatar.Image 
                    size={70} 
                    source={{ uri: doc.image || 'https://via.placeholder.com/150' }} 
                  />
                  <View style={{ marginLeft: 15, flex: 1 }}>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <Text style={styles.docSpec}>{doc.specialty}</Text>
                    <View style={styles.ratingRow}>
                      <Text style={styles.docRating}>⭐ {doc.rating}</Text>
                      <Text style={styles.docExp}> • {doc.experience} Years Exp.</Text>
                    </View>
                    <Text style={styles.docPrice}>Fees: ${doc.fees}</Text>
                  </View>
                  <IconButton icon="chevron-right" iconColor="#677294" />
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))
        )}

        {/* Empty State */}
        {!loading && doctors.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Text style={{ color: '#677294' }}>No doctors found in your area.</Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
};



const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA', 
    paddingHorizontal: 20 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 50, 
    marginBottom: 20 
  },
  welcomeText: { 
    fontSize: 16, 
    color: '#677294' 
  },
  userName: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  searchBar: { 
    borderRadius: 12, 
    backgroundColor: '#FFF', 
    elevation: 2, 
    marginBottom: 25 
  },
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 15 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  categories: { 
    marginBottom: 25 
  },
  categoryItem: { 
    alignItems: 'center', 
    marginRight: 20 
  },
  categoryLabel: { 
    fontSize: 12, 
    color: '#677294', 
    marginTop: 5 
  },
  doctorCard: { 
    backgroundColor: '#FFF', 
    borderRadius: 15, 
    marginBottom: 15, 
    elevation: 1 
  },
  cardContent: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  docName: { 
    fontSize: 17, 
    fontWeight: 'bold' 
  },
  docSpec: { 
    color: '#0EBE7E', 
    fontSize: 14,
    fontWeight: '500'
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4
  },
  docRating: { 
    color: '#FFD700', 
    fontSize: 13, 
    fontWeight: 'bold'
  },
  docExp: {
    color: '#677294',
    fontSize: 13
  },
  docPrice: {
    marginTop: 5,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333'
  },
  servicesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  serviceItem: {
    alignItems: 'center',
    width: '30%',
  },
  serviceIcon: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    elevation: 2, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  serviceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#677294',
  },
  // ... Add these to your styles in HomeScreen.js
aiBanner: {
  backgroundColor: '#0EBE7E',
  borderRadius: 15,
  padding: 20,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 25
},
aiTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
aiSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
});

export default HomeScreen;