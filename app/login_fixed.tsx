import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmpassword, setConfirmPassword] = useState('');

  const handleLogin = () => {
    console.log('EMAIL', email);
    console.log('PASSWORD', password);
    console.log('CONFIRMPASSWORD', confirmpassword);
    // Add your login logic here
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Login</Text>
      <Text style={styles.container2Text}>Don't have an account? Sign up</Text>
      <TouchableOpacity onPress={() => router.push('/signup')}>
        <Text style={styles.container2Text}>Sign Up</Text>
      </TouchableOpacity>
      <TextInput
        placeholder="Email"
        keyboardType="email-address"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        keyboardType="default"
        secureTextEntry={true}
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        placeholder="Confirm Password"
        keyboardType="default"
        secureTextEntry={true}
        style={styles.input}
        value={confirmpassword}
        onChangeText={setConfirmPassword}
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttontext}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
    padding: 16,
  },
  container2Text: {
    fontSize: 16,
    fontWeight: '400',
    color: '#4F58FF',
    textAlign: 'left',
    textDecorationLine: 'underline',
    marginBottom: 8,
  },
  text: {
    fontSize: 20,
    textAlign: 'center',
    margin: 10,
  },
  input: {
    width: '100%',
    maxWidth: 350,
    height: 48,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#4F58FF',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 10,
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
  },
  buttontext: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
