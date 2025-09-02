import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const result = () => {
    const { questions, answers } = useLocalSearchParams();
    const router = useRouter();

    const qList = JSON.parse(questions as string);
    const ans = JSON.parse(answers as string);

    const score = qList.reduce((acc: number, q: any, i: number) => {
        if (ans[i] === q.correct_answer) return acc + 1;
        return acc;
    }, 0)


    const handleReturnHome = () => {
        router.push('/homescreen')
    }
    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center' }}>Result Screen</Text>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Your Score: {score}/{qList.length}</Text>

                {qList.map((q: any, i: number) => (
                    <View key={i} style={styles.summaryContainer}>

                        {/* The list of questions */}
                        <Text style={styles.questions}>
                            {i + 1}. {q.question.replace(/&quot;/g, '"')}
                        </Text>

                        {/* This line shows the options the user selected if it is the right or wrong one */}
                        <Text style={{ color: ans[i] === q.correct_answer ? 'green' : 'red' }}>
                            Your Answer: {ans[i] || "Not Answered"}
                        </Text>

                        {/* This line shows the correct answer */}
                        <Text style={{ color: 'green' }}>Correct Answer: {q.correct_answer}</Text>
                    </View>
                ))}

            </ScrollView>

            <TouchableOpacity style={styles.button} onPress={handleReturnHome}>
                <Text style={styles.buttontext}>Back to Home</Text>
            </TouchableOpacity>
        </View>
    )
}

export default result

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: 'white',
    },
    button: {
        backgroundColor: '#4F58FF',
        padding: 12,
        borderRadius: 20,
        textAlign: 'center',
        marginVertical: 40,

    },

    buttontext: {
        fontSize: 25,
        fontFamily: 'Itim',
        fontWeight: 'ultralight',
        textAlign: 'center',
        color: '#FFFFFF',
    },

    summaryContainer: {
        marginBottom: 20,
        padding: 10,
        borderWidth: 1,
        borderRadius: 6
    },
    questions: {
        fontWeight: 'bold',
        marginBottom: 5
    },

    scrollContainer: {
        paddingBottom: 80
    }
})