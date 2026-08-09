import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Animated } from 'react-native';
import { useQuiz } from '../context/QuizContext';
import { colors } from '../utils/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

export const QuizScreen = ({ navigation }: any) => {
  const { state, dispatch } = useQuiz();
  const question = state.questions[state.currentIndex];

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [fadeAnim] = useState(new Animated.Value(0));

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return; // Prevent multiple selections
    setSelectedOption(index);

    const isCorrect = index === question.correctAnswerIndex;
    dispatch({ type: 'ANSWER_QUESTION', payload: { isCorrect } });

    // Fade in description
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const handleNext = () => {
    if (state.currentIndex + 1 >= state.questions.length) {
      navigation.replace('Result');
    } else {
      setSelectedOption(null);
      fadeAnim.setValue(0);
      dispatch({ type: 'NEXT_QUESTION' });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.progress}>Question {state.currentIndex + 1} / {state.questions.length}</Text>
          <Text style={styles.score}>Score: {state.score}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.questionText}>{question.question}</Text>
        </View>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => {
            let optionStyle: any = styles.optionButton;
            let textStyle: any = styles.optionText;

            if (selectedOption !== null) {
              if (index === question.correctAnswerIndex) {
                optionStyle = [styles.optionButton, styles.correctOption];
                textStyle = [styles.optionText, styles.correctText];
              } else if (index === selectedOption) {
                optionStyle = [styles.optionButton, styles.wrongOption];
                textStyle = [styles.optionText, styles.wrongText];
              }
            }

            return (
              <Pressable
                key={index}
                style={optionStyle}
                onPress={() => handleOptionSelect(index)}
              >
                <Text style={textStyle}>{option}</Text>
              </Pressable>
            );
          })}
        </View>

        {selectedOption !== null && (
          <Animated.View style={[styles.descriptionCard, { opacity: fadeAnim }]}>
            <Text style={styles.descriptionTitle}>
              {selectedOption === question.correctAnswerIndex ? 'Correct! 🎉' : 'Incorrect 💡'}
            </Text>
            <Text style={styles.descriptionText}>{question.description}</Text>
            <Pressable style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>Next</Text>
            </Pressable>
          </Animated.View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  progress: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  score: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  questionText: {
    color: colors.textPrimary,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: 'bold',
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: colors.optionBackground,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  correctOption: {
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
    borderColor: colors.success,
  },
  wrongOption: {
    backgroundColor: 'rgba(255, 23, 68, 0.1)',
    borderColor: colors.error,
  },
  optionText: {
    color: colors.textPrimary,
    fontSize: 16,
  },
  correctText: {
    color: colors.success,
    fontWeight: 'bold',
  },
  wrongText: {
    color: colors.error,
    fontWeight: 'bold',
  },
  descriptionCard: {
    marginTop: 30,
    backgroundColor: 'rgba(213, 0, 249, 0.1)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  descriptionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  descriptionText: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  nextButton: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  nextButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
