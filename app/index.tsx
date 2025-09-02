
import First from '@/components/First'
import Signup from '@/components/First'
import React from 'react'
import { Image, StyleSheet, View } from 'react-native'

const index = () => {
    return (
        <View style={styles.container}>
            {/* <Image
        source={require('../assets/images/img1.png')} style={styles.image}/>
       */}

            <First />

        </View>
    )
}

export default index

const styles = StyleSheet.create({
      container: {
        height: 852,
        width: 393,
        padding: 30,
        backgroundColor: '#ffffffff',
        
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
});