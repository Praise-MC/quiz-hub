import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image,Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
const forgotpassword = () => {
    const [email, setEmail] = useState('');

    const handleforgotpassword = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Invalid Email', 'Please enter a valid email address.');
            return;
        }
        // Proceed with forgot password logic
        console.log('EMAIL', email);
        Alert.alert('Reset Link Sent', 'If this email is registered, a reset link will be sent.');
    };

    return (
        <View style={styles.outer}>
            {/* <Image source={require('../assets/image.png')} style={styles.image} /> */}
            <View style={styles.container}>
                <Text style={styles.upperText}>Forgot Password</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        placeholder="Email"
                        keyboardType="email-address"
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholderTextColor="#888"
                    />
                    <TouchableOpacity style={styles.button} onPress={handleforgotpassword}>
                        <Text style={styles.buttontext}>Send Reset Link</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.loginLink} onPress={() => router.push('/login')}>
                        <Text style={styles.loginLinkText}>Back to Login</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default forgotpassword

const styles = StyleSheet.create({
    outer: {
        flex: 1,
        backgroundColor: '#fff',
    },

    container: {
        flex: 1,
        backgroundColor: '#fff',
        // alignItems: 'center',
        paddingHorizontal: 24,
        width: '100%',
        paddingTop: 60,
    },
    upperText: {
        fontSize: 32,
        textAlign: 'left',
        fontFamily: 'Itim',
        marginBottom: 90,
        color: '#222',
    },
    inputContainer: {
        width: '100%',
        alignItems: 'center',
    },
    input: {
        width: 327,
        height: 48,
        borderColor: '#e0e0e0',
        borderWidth: 1,
        borderRadius: 36,
        paddingHorizontal: 10,
        marginBottom: 80,
        backgroundColor: '#F4EAEA',
        fontSize: 16,
        color: '#8F8A8A',
        fontFamily: 'Itim',
    },
    button: {
        backgroundColor: '#4F58FF',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
        width: 327,
    },
    buttontext: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        fontFamily: 'Itim',
    },
    loginLink: {
        marginTop: 20,
        alignItems: 'center',
    },
    loginLinkText: {
        color: '#4F58FF',
        fontSize: 16,
        textDecorationLine: 'underline',
        fontFamily: 'Itim',
    },
    image: {
        width: '100%',
        height: 200,
        resizeMode: 'contain',
        marginBottom: 20,
    },
});




