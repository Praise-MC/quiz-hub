import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const homescreen = () => {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true)
    const router = useRouter();

    const handleQuiz = (item: any) => {
        router.push({
            pathname: "/quiz",
            params: { id: item.id, name: item.name }
        })
    }

    useEffect(() => {
        fetch("https://opentdb.com/api_category.php")
            .then((res) => res.json())
            .then((data) => setCategories(data.trivia_categories))
            .catch((err) => console.error("Error:", err))
            .finally(() => setLoading(false));
    }, []);


    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
                <Text>Loading categories...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Quiz hub</Text>
            <FlatList
                data={categories}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.button} onPress={() => handleQuiz(item)}>
                        <Text style={styles.buttontext}>{item.name}</Text>
                    </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 60, }}
            />

        </View>
    )
}
export default homescreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        height: '100%',
        width: '100%',
        padding: 20,
    },
    text: {
        fontSize: 36,
        fontWeight: '400',
        fontFamily: 'Itim',
        marginTop: 40,
        marginLeft: 18,
    },
    button: {
        borderWidth: 1,
        borderColor: '#4F58FF',
        padding: 17,
        borderRadius: 10,
        marginTop: 35,

    },
    buttontext: {
        fontSize: 16,
        fontFamily: 'Itim',
        fontWeight: 'ultralight',
        textAlign: 'left',
        color: '#4F58FF',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white'
    }
})