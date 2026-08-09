import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Question, softwareEngineeringQuestions } from '../data/questions';

type QuizState = {
  questions: Question[];
  currentIndex: number;
  score: number;
  isFinished: boolean;
};

type QuizAction =
  | { type: 'ANSWER_QUESTION'; payload: { isCorrect: boolean } }
  | { type: 'NEXT_QUESTION' }
  | { type: 'RESET_QUIZ' };

const initialState: QuizState = {
  questions: softwareEngineeringQuestions,
  currentIndex: 0,
  score: 0,
  isFinished: false,
};

const quizReducer = (state: QuizState, action: QuizAction): QuizState => {
  switch (action.type) {
    case 'ANSWER_QUESTION':
      return {
        ...state,
        score: action.payload.isCorrect ? state.score + 1 : state.score,
      };
    case 'NEXT_QUESTION':
      const nextIndex = state.currentIndex + 1;
      return {
        ...state,
        currentIndex: nextIndex,
        isFinished: nextIndex >= state.questions.length,
      };
    case 'RESET_QUIZ':
      return initialState;
    default:
      return state;
  }
};

const QuizContext = createContext<{
  state: QuizState;
  dispatch: React.Dispatch<QuizAction>;
} | null>(null);

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};
