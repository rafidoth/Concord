import { create } from "zustand";

interface QuestionStoreState {
    answers: Record<string, any>;
    setAnswer: (questionId: string, answer: any) => void;
    clearAnswers: () => void;
}

export const useQuestionStore = create<QuestionStoreState>((set) => ({
    answers: {},
    setAnswer: (questionId, answer) =>
        set((state) => ({
            answers: {
                ...state.answers,
                [questionId]: answer,
            },
        })),
    clearAnswers: () => set({ answers: {} }),
}));
