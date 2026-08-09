import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useQuiz } from '../context/QuizContext';
import { colors } from '../utils/colors';
import { LinearGradient } from 'expo-linear-gradient';

export const ResultScreen = ({ navigation }: any) => {
  const { state, dispatch } = useQuiz();

  const handleRestart = () => {
    dispatch({ type: 'RESET_QUIZ' });
    navigation.replace('Quiz');
  };

  const percentage = Math.round((state.score / state.questions.length) * 100);

  return (
    <LinearGradient
      colors={[colors.background, '#1A1A2E']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Quiz Completed!</Text>
        
        <View style={styles.scoreCircle}>
          <Text style={styles.scoreText}>{state.score} / {state.questions.length}</Text>
          <Text style={styles.percentageText}>{percentage}%</Text>
        </View>

        <Text style={styles.message}>
          {percentage >= 80 ? 'Excellent job, senior dev! 🚀' : 
           percentage >= 50 ? 'Good effort, keep learning! 💻' : 
           'Time to hit the docs! 📚'}
        </Text>

        <Pressable style={styles.restartButton} onPress={handleRestart}>
          <Text style={styles.restartButtonText}>Try Again</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 40,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 40,
  },
  scoreCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    borderWidth: 4,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.primary,
  },
  percentageText: {
    fontSize: 24,
    color: colors.textSecondary,
    marginTop: 8,
  },
  message: {
    fontSize: 18,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 40,
  },
  restartButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  restartButtonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
