import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MOCK_QUESTIONS } from "@/features/questions/api";
import type { Question } from "@/features/questions/types";
import type { NewQuestionInput } from "./types";

const createQuestion = async (input: NewQuestionInput): Promise<{ success: boolean; message: string }> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const position =
        MOCK_QUESTIONS.reduce((max, question) => Math.max(max, question.position), 0) + 1;
    const question = { id: `q-${Date.now()}`, position, ...input } as Question;

    MOCK_QUESTIONS.push(question);
    return { success: true, message: "Question created successfully" };
};

export function useCreateQuestion(setId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createQuestion,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["questions", setId] });
        },
    });
}
