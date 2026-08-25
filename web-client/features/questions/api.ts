import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Question } from "./types";

export const MOCK_QUESTIONS: Question[] = [
    {
        id: "q1",
        type: "MCQ",
        questionText: "Which of the following is a Hook in React?",
        difficulty: "Easy",
        position: 1,
        choices: ["useState", "useComponent", "useClass", "useRender"],
        correctOptionIndices: 0,
    },
    {
        id: "q2",
        type: "MCQ",
        questionText: "What does CSS stand for?",
        difficulty: "Easy",
        position: 2,
        choices: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        correctOptionIndices: 1,
    },
    {
        id: "q3",
        type: "TF",
        questionText: "React components must always return a single root JSX element.",
        difficulty: "Medium",
        position: 3,
        correctAnswer: true,
    },
    {
        id: "q4",
        type: "TF",
        questionText: "Next.js App Router only supports Server Components.",
        difficulty: "Medium",
        position: 4,
        correctAnswer: false,
    },
    {
        id: "q5",
        type: "FIB",
        questionText: "To declare a state variable in React, you use the ___ hook.",
        difficulty: "Easy",
        position: 5,
        blankSpaceIndices: 10,
        correctAnswers: ["useState"],
    },
    {
        id: "q6",
        type: "FIB",
        questionText: "The primary language used to style web pages is ___.",
        difficulty: "Easy",
        position: 6,
        blankSpaceIndices: 9,
        correctAnswers: ["CSS"],
    },
    {
        id: "q7",
        type: "SQ",
        questionText: "Explain the difference between props and state in React.",
        difficulty: "Hard",
        position: 7,
        maxWords: 100,
        sampleAnswer: "Props are passed to components from above and are immutable. State is managed within the component and can change over time.",
    },
    {
        id: "q8",
        type: "SQ",
        questionText: "Describe the concept of 'Hydration' in Next.js.",
        difficulty: "Hard",
        position: 8,
        maxWords: 150,
        sampleAnswer: "Hydration is the process where React attaches event listeners to the pre-rendered HTML sent from the server, making it fully interactive on the client side.",
    },
    {
        id: "q9",
        type: "MCQ",
        questionText: "Which HTTP method is typically used to create a new resource?",
        difficulty: "Medium",
        position: 9,
        choices: ["GET", "PUT", "POST", "DELETE"],
        correctOptionIndices: 2,
    },
    {
        id: "q10",
        type: "FIB",
        questionText: "The ___ pattern separates read and write operations, commonly used in CQRS.",
        difficulty: "Hard",
        position: 10,
        blankSpaceIndices: 1,
        correctAnswers: ["CQRS"],
    },
];


export const fetchQuestionsBySetId = async (setId: string): Promise<Question[]> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return MOCK_QUESTIONS.sort((a, b) => a.position - b.position);
};

export const useQuestionsBySetId = (setId: string) => {
    return useQuery({
        queryKey: ["questions", setId],
        queryFn: () => fetchQuestionsBySetId(setId),
        enabled: !!setId,
    });
};

export const updateQuestion = async (updated: Question): Promise<{ success: boolean; message: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const index = MOCK_QUESTIONS.findIndex((q) => q.id === updated.id);
    if (index === -1) throw new Error("Question not found");
    MOCK_QUESTIONS[index] = updated;
    return { success: true, message: "Question updated successfully" };
};

export function useUpdateQuestion(setId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateQuestion,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["questions", setId] });
        },
    });
}

export const deleteQuestion = async (questionId: string): Promise<{ success: boolean; message: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const index = MOCK_QUESTIONS.findIndex((q) => q.id === questionId);
    if (index === -1) throw new Error("Question not found");
    MOCK_QUESTIONS.splice(index, 1);
    return { success: true, message: "Question deleted successfully" };
};

export function useDeleteQuestion(setId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteQuestion,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["questions", setId] });
        },
    });
}
