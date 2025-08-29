import React, { useMemo, useState } from "react";
import { View, Text, Button, TouchableOpacity, StyleSheet} from "react-native";

type QuizQuestion = {
    question: string;
    options: string[];
    answer: string;
};

type QuizProps = {
    questions?: QuizQuestion[];
    onCompleted?: (score: number, total: number) => void;
};

export default function Quiz({ questions: questionsProp, onCompleted }: QuizProps) {
    const questions = useMemo<QuizQuestion[]>(() => questionsProp ?? [
        {
            question: "What is the capital of France?",
            options: ["Paris", "London", "Berlin", "Madrid"],
            answer: "Paris",
        },
        {
            question: "What is the capital of Germany?",
            options: ["Paris", "London", "Berlin", "Madrid"],
            answer: "Berlin",
        }
    ], [questionsProp]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

    const submitAnswer = () => {
        const correctAnswer = questions[currentQuestion].answer;
        const isCorrect = selectedAnswer === correctAnswer;
        setScore(prev => prev + (isCorrect ? 1 : 0));

        const isLast = currentQuestion >= questions.length - 1;
        if (isLast) {
            const finalScore = (score + (isCorrect ? 1 : 0));
            onCompleted?.(finalScore, questions.length);
            // Reset for next run
            setCurrentQuestion(0);
            setSelectedAnswer(null);
            setScore(0);
            return;
        }

        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
    }
    return (
        <View style={styles.container}>
            <View style={styles.questionContainer}>
                <Text style={styles.question}>
                    {`Question ${currentQuestion + 1} of ${questions.length}`}
                </Text>
                <Text style={styles.question}>{questions[currentQuestion].question}</Text>
                {questions[currentQuestion].options.map((option) => {
                    const isSelected = selectedAnswer === option;
                    return (
                        <TouchableOpacity
                            key={option}
                            style={[styles.optionButton, isSelected ? styles.optionButtonSelected : null]}
                            onPress={() => setSelectedAnswer(option)}
                        >
                            <Text style={styles.optionText}>{option}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
            <Button title={currentQuestion >= questions.length - 1 ? "Finish" : "Next"} onPress={submitAnswer} disabled={!selectedAnswer}/>
        </View>
    );
} 

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  questionContainer: {
    marginBottom: 20,
  },
  question: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  optionButton: {
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#f0f0f0",
    marginBottom: 10,
  },
  optionButtonSelected: {
    backgroundColor: "#d6e4ff",
    borderWidth: 1,
    borderColor: "#3b82f6",
  },
  optionText: {
    fontSize: 16,
  },
})