import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React from 'react'

const forgotpassword2 = () => {
  return (
     <View style={styles.container}>
                
                <TouchableOpacity>
                    <View style={styles.button}>
                        <Text style={styles.buttontext}>anime</Text>
                    </View>
                </TouchableOpacity>
    
    
    
                <TouchableOpacity>
                    <View style={styles.button}>
                        <Text style={styles.buttontext}>sports</Text>
                    </View>
                </TouchableOpacity>
    
    
                <TouchableOpacity>
                    <View style={styles.button}>
                        <Text style={styles.buttontext}>methology</Text>
                    </View>
                </TouchableOpacity>
    
    
                <TouchableOpacity>
                    <View style={styles.button}>
                        <Text style={styles.buttontext}>cartoon</Text>
                    </View>
                </TouchableOpacity>
    
    
    </View>
  )
}

export default forgotpassword2

const styles = StyleSheet.create({
  container:{
    flex:1,
    height:'100%',
    width:'100%',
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
        paddingVertical: 17,
        paddingHorizontal: 17,
        borderRadius: 10,
        textAlign: 'left',
        marginTop: 35,
        width: 327,
        marginLeft: 18,
    },
    buttontext: {
        fontSize: 25,
        fontFamily: 'Itim',
        fontWeight: 'ultralight',
        textAlign: 'left',
        color: '#FFFFFF'
    },
})