import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { Text, Searchbar, Card, Button, ActivityIndicator } from 'react-native-paper';
import API from '../services/api';

const PharmacyScreen = ({ navigation }) => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await API.get('/pharmacy/all');
      setMedicines(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Pharmacy Store</Text>
      <Searchbar placeholder="Search medicine..." style={styles.search} />

      {loading ? (
        <ActivityIndicator color="#0EBE7E" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={medicines}
          numColumns={2} // Grid layout
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <Card.Content>
                <Text style={styles.medName}>{item.name}</Text>
                <Text style={styles.medBrand}>{item.brand}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <Button 
                    mode="contained" 
                    buttonColor="#0EBE7E" 
                    onPress={() => alert("Added to cart")}
                    labelStyle={{ fontSize: 10 }}
                    style={{ marginTop: 10 }}
                >
                  Buy
                </Button>
              </Card.Content>
            </Card>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 15 },
  header: { fontSize: 24, fontWeight: 'bold', marginTop: 40, marginBottom: 15 },
  search: { marginBottom: 20, borderRadius: 10 },
  card: { flex: 1, margin: 5, backgroundColor: '#fff', borderRadius: 12 },
  image: { width: '100%', height: 100, borderTopLeftRadius: 12, borderTopRightRadius: 12, resizeMode: 'contain', marginTop: 10 },
  medName: { fontSize: 14, fontWeight: 'bold' },
  medBrand: { fontSize: 12, color: 'gray' },
  price: { fontSize: 16, fontWeight: 'bold', color: '#0EBE7E', marginTop: 5 }
});

export default PharmacyScreen;