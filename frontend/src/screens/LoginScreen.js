import React, { useState, useContext } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext'; // To save login state
import API from '../services/api'; // To talk to the backend

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Get the login function from our Context
  const { login } = useContext(AuthContext);
const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    // 1. Basic Validation
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    setLoading(true);
    try {
      // 2. Send request to Backend
      const response = await API.post('/auth/login', {
        email: email.trim().toLowerCase(),
        password: password
      });

      // 3. If successful, save user data globally
      login(response.data); 
      
      Alert.alert("Success", `Welcome back, ${response.data.user.name}!`);
      
      // Note: We will add navigation to the Dashboard in the next step!
      
    } catch (error) {
      console.log("Login Error:", error);
      Alert.alert(
        "Login Failed", 
        error.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>MedConnect</Text>
        <Text style={styles.subtitle}>Your Health, Our Priority</Text>

        <TextInput
          label="Email"
          value={email}
          onChangeText={text => setEmail(text)}
          mode="outlined"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          left={<TextInput.Icon icon="email" />}
        />

        <TextInput
  label="Password"
  value={password}
  onChangeText={text => setPassword(text)}
  mode="outlined"
  secureTextEntry={!showPassword} // If showPassword is true, security is OFF
  style={styles.input}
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
          onPress={handleLogin}
          loading={loading}
          disabled={loading}
          style={styles.button}
          contentStyle={{ height: 50 }}
        >
          {loading ? "Checking..." : "Login"}
        </Button>

        <Button 
          mode="text" 
          onPress={() => navigation.navigate('Register')}
          style={styles.textButton}
        >
          Don{"'"}t have an account? Register
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  inner: { 
    flex: 1, 
    padding: 20, 
    justifyContent: 'center' 
  },
  title: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#0EBE7E', 
    textAlign: 'center' 
  },
  subtitle: { 
    fontSize: 16, 
    color: '#677294', 
    textAlign: 'center', 
    marginBottom: 40 
  },
  input: { 
    marginBottom: 15 
  },
  button: { 
    marginTop: 10, 
    borderRadius: 8, 
    backgroundColor: '#0EBE7E' 
  },
  textButton: { 
    marginTop: 10 
  }
});

export default LoginScreen;