import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Simple mock login
    if (email === 'user@gmail.com' && password === '12345') {
      navigation.replace('Home'); // Go to Home screen
    } else {
      Alert.alert('Login Failed', 'Try user@gmail.com / 12345');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Women's Safety App</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 40, color: '#ff3399' },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginVertical: 10,
  },
  loginButton: {
    backgroundColor: '#ff3399',
    paddingVertical: 14,
    paddingHorizontal: 80,
    borderRadius: 10,
    marginTop: 20,
  },
  loginText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
