import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import API from '../services/api';

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  // NEW: State to show/hide password
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      await API.post('/auth/register', {
        name,
        email: email.trim().toLowerCase(),
        password,
        role: 'patient'
      });
      Alert.alert("Success", "Account created successfully!");
      navigation.navigate('Login');
    } catch (error) {
      Alert.alert("Registration Failed", error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join us and start booking appointments</Text>

      <TextInput 
        label="Full Name" 
        mode="outlined" 
        style={styles.input} 
        value={name} 
        onChangeText={setName} 
        left={<TextInput.Icon icon="account" />}
      />

      <TextInput 
        label="Email" 
        mode="outlined" 
        style={styles.input} 
        value={email} 
        onChangeText={setEmail} 
        keyboardType="email-address" 
        autoCapitalize="none" 
        left={<TextInput.Icon icon="email" />}
      />

      {/* UPDATED PASSWORD INPUT */}
      <TextInput 
        label="Password" 
        mode="outlined" 
        style={styles.input} 
        secureTextEntry={!showPassword} 
        value={password} 
        onChangeText={setPassword} 
        left={<TextInput.Icon icon="lock" />}
        right={
          <TextInput.Icon 
            icon={showPassword ? "eye-off" : "eye"} 
            onPress={() => setShowPassword(!showPassword)} 
          />
        }
      />

      <Button 
        mode="contained" 
        onPress={handleRegister} 
        loading={loading}
        disabled={loading}
        style={styles.button}
        contentStyle={{ height: 50 }}
      >
        Register
      </Button>

      <Button mode="text" onPress={() => navigation.navigate('Login')}>
        Already have an account? Login
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0EBE7E', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#677294', textAlign: 'center', marginBottom: 30 },
  input: { marginBottom: 15 },
  button: { marginTop: 10, borderRadius: 8, backgroundColor: '#0EBE7E' }
});

export default RegisterScreen;