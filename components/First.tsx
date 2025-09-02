import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';

const First = () => {
  const router = useRouter();
  const handleNext = () => {
    router.push('/')
  };
  return (
    <View style={styles.container}>
      <Text style={styles.toptext}>First</Text>
      <Text style={styles.container2Text}>

      </Text>
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttontext}>Next</Text>
      </TouchableOpacity>
    </View>
  )
}

export default First

const styles = StyleSheet.create({
   
  container: {
        height: 852,
        width: 393,
        padding: 30,
        backgroundColor: '#FFFFFF',
        
    },
    toptext: {
        fontSize: 36,
        fontWeight: 'bold',
        
    },
    input: {
        width: 327,
        height: 48,
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderRadius: 36,
        backgroundColor: '#F4EAEA',
        marginBottom: 40,
        },
    inputContainer: {
        marginTop: 50,
    },
    container2Text: {
        fontSize: 16,
        fontWeight: 'regular',
        color: '#4F58FF',
        textAlign: 'left',
        gap: 180,
        textDecorationLine: 'underline',
    },
    button: {
        backgroundColor: '#4F58FF',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 36,
        alignItems: 'center',
        marginTop: 60,

    },
    buttontext: {
        color: '#ffffffff',
        fontSize: 18,
        fontWeight: 'black',
        textAlign: 'center',
    },
})