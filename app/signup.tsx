import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmpassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = () => {
    if (!email || !password || !confirmpassword) {
      Alert.alert('Missing Fields', 'Please fill in all fields.');
      return;
    }
    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    if (password !== confirmpassword) {
      Alert.alert('Password Mismatch', 'Passwords do not match.');
      return;
    }
    // Proceed with signup logic
    console.log('EMAIL', email);
    console.log('PASSWORD', password);
    console.log('CONFIRMPASSWORD', confirmpassword);
    router.push('/homescreen');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Create Account</Text>
      <Text style={styles.subtitle}>Sign up to get started</Text>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholderTextColor="#888"
        />
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Password"
            keyboardType="default"
            secureTextEntry={!showPassword}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setShowPassword((prev) => !prev)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={showPassword ? 'eye-off' : 'eye'}
              size={22}
              color="#4F58FF"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Confirm Password"
            keyboardType="default"
            secureTextEntry={!showConfirmPassword}
            style={styles.input}
            value={confirmpassword}
            onChangeText={setConfirmPassword}
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setShowConfirmPassword((prev) => !prev)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={showConfirmPassword ? 'eye-off' : 'eye'}
              size={22}
              color="#4F58FF"
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.rowLinks}>
        <TouchableOpacity onPress={() => router.push('/login')}>
          <Text style={styles.signupText}>Already have an account?</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/forgotpassword')}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttontext}>Sign Up</Text>
      </TouchableOpacity>

    </View>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FCFF',
    // alignItems: 'center',
    paddingHorizontal: 24,
    height: 852,
    width: '100%',
  },
  welcome: {
    fontSize: 28,
    color: '#222',
    marginBottom: 10,
    textAlign: 'left',
    marginTop: 50,
    fontFamily: 'Itim',
  },
  subtitle: {
    fontSize: 16,
    color: '#000000ff',
    marginBottom: 40,
    fontFamily: 'Itim',
    textAlign: 'left',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 26,
  },
  input: {
    width: 327,
    height: 48,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    borderRadius: 36,
    paddingHorizontal: 10,
    marginBottom: 30,
    backgroundColor: '#F4EAEA',
    fontSize: 16,
    color: '#8F8A8A',
    alignItems: 'center',
    paddingVertical: 10,
    fontFamily: 'Itim',
  },
  rowLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 32,
  },
  forgotText: {
    fontSize: 14,
    color: '#4F58FF',
    textDecorationLine: 'underline',
    marginBottom: 8,
    gap: 180,
    flexDirection: 'row',
    fontFamily: 'Itim',
  },
  signupText: {
    fontSize: 14,
    color: '#F96666',
    textDecorationLine: 'underline',
    marginBottom: 8,
    gap: 280,
    flexDirection: 'row',
    fontFamily: 'Itim',
  },
  button: {
    backgroundColor: '#4F58FF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
    marginTop: 8,
    shadowColor: '#4F58FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  inputWrapper: {
    position: 'relative',
    justifyContent: 'center',
  },
  iconButton: {
    position: 'absolute',
    right: 18,
    top: 13,
    padding: 4,
    zIndex: 1,
  },
  buttontext: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'Itim',
  },
});