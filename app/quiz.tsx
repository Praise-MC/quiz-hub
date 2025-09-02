import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const decodeHtml = (text: string) =>{
  if(!text) return " ";

  return text
  .replace(/&quot;/g, '"')
  .replace(/&#039;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/&eacute;/g, 'e')
  .replace(/&uuml;/g, 'u')
  .replace(/&rsquo;/g, '')
  .replace(/&quot;/g, '"')
  .replace(/&quot;/g, '"')
  .replace(/&quot;/g, '"')
  .replace(/&quot;/g, '"')
  .replace(/&quot;/g, '"')

}



const quiz = () => {
  const { id, name } = useLocalSearchParams();
  const [questions, setQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({})
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    fetch(`https://opentdb.com/api.php?amount=10&category=${id}&difficulty=easy&type=multiple`)
      .then((res) => res.json())
      .then((data) => setQuestions(data.results))
      .catch((err) => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, [id]);


  const optionLabels = ['A', 'B', 'C', 'D'];

  const handleAnswer = (qIndex: number, answer: string) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: answer }))
  }

  const handleSubmit = (questions: any, answers: any) => {
    router.push({
      pathname: '/result',
      params: {
        questions: JSON.stringify(questions),
        answers: JSON.stringify(answers),
      }
    })

  }


      if (loading) {
          return (
              <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color="#0000ff" />
                  <Text>Loading Questions...</Text>
              </View>
          );
      }
  
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 80 }} style={styles.container}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>{name}</Text>

      {questions.map((q, index) => {
        const options = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);
        return (
          <View key={index} style={{ marginBottom: 20 }}>
            <Text style={{ marginBottom: 10, }}>{index + 1}. {decodeHtml(q.question)} </Text>
            {options.map((option, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => handleAnswer(index, option)}
                style={{
                  padding: 10,
                  borderWidth: 1,
                  borderColor: 'blue',
                  borderRadius: 6,
                  marginVertical: 8,
                  backgroundColor: answers[index] === option ? 'blue' : 'transparent'
                }}
              >
                <Text style={{color:  answers[index] === option ? 'white' : 'black'}}>{optionLabels[i]}. {decodeHtml(option)}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );
      })}

      {questions.length > 0 && (
        <TouchableOpacity style={styles.button} onPress={() => handleSubmit(questions, answers)}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>

      )}
    </ScrollView>
  )
}

export default quiz

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 20,
  },
  button:{
    padding: 12,
    backgroundColor: 'blue',
    borderRadius: 8,
    marginTop: 18
  },
  buttonText:{
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white'
    }
})