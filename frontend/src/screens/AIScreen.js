import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, Card, Avatar, ActivityIndicator } from 'react-native-paper';
import API from '../services/api';

const AIScreen = () => {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAICheck = async () => {
    if (!symptoms) return Alert.alert("Please describe how you feel.");
    
    setLoading(true);
    try {
      const res = await API.post('/ai/check-symptoms', { symptoms });
      setResult(res.data);
    } catch (err) {
      Alert.alert("Error", "AI Assistant is currently offline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar.Icon size={60} icon="robot" style={{backgroundColor: '#0EBE7E'}} />
        <Text style={styles.title}>AI Health Assistant</Text>
        <Text style={styles.subtitle}>Describe your symptoms and I will help you understand what to do next.</Text>
      </View>

      <TextInput
        mode="outlined"
        placeholder="Example: I have a mild headache and my throat feels dry..."
        multiline
        numberOfLines={5}
        value={symptoms}
        onChangeText={setSymptoms}
        style={styles.input}
        outlineColor="#0EBE7E"
      />

      <Button 
        mode="contained" 
        onPress={handleAICheck} 
        loading={loading}
        style={styles.button}
      >
        Analyze Symptoms
      </Button>

      {result && (
        <Card style={styles.resultCard}>
          <Card.Content>
            <Text style={styles.resultTitle}>AI Analysis:</Text>
            <Text style={styles.diagnosis}>{result.diagnosis}</Text>
            
            <Text style={styles.label}>Recommendation:</Text>
            <Text style={styles.text}>{result.recommendation}</Text>
            
            <View style={styles.specialistBox}>
              <Text style={styles.specText}>Suggested Specialist: {result.specialist}</Text>
            </View>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 20 },
  header: { alignItems: 'center', marginTop: 50, marginBottom: 30 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginTop: 10 },
  subtitle: { textAlign: 'center', color: '#677294', marginTop: 10, paddingHorizontal: 20 },
  input: { backgroundColor: '#fff', marginBottom: 20 },
  button: { backgroundColor: '#0EBE7E', paddingVertical: 5 },
  resultCard: { marginTop: 30, borderRadius: 15, backgroundColor: '#fff', elevation: 4, marginBottom: 50 },
  resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#0EBE7E', marginBottom: 10 },
  diagnosis: { fontSize: 16, fontWeight: '600', marginBottom: 15 },
  label: { fontWeight: 'bold', marginTop: 10, color: '#333' },
  text: { color: '#677294', lineHeight: 20 },
  specialistBox: { marginTop: 20, padding: 10, backgroundColor: '#E1F5EC', borderRadius: 8 },
  specText: { color: '#0EBE7E', fontWeight: 'bold', textAlign: 'center' }
});

export default AIScreen;