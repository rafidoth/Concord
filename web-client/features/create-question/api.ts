import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { NewQuestionInput } from "./types";
import api from "@/lib/axios";

interface CreateQuestionResponse {
    success: boolean;
    message: string;
    questionSetId?: string;
    questionId?: string;
}

const createQuestion = async ({
    setId,
    input,
}: {
    setId: string;
    input: NewQuestionInput;
}): Promise<CreateQuestionResponse> => {
    // Transform flat UI types into the nested backend payload
    const payload = {
        type: input.type,
        questionText: input.questionText,
        difficulty: input.difficulty,
        explanation: "",
        fields: {
            mcqChoices: input.type === "MCQ" ? input.choices : null,
            mcqCorrectChoiceIndices: input.type === "MCQ" ? input.correctOptionIndices : null,
            tfCorrectAnswer: input.type === "TF" ? input.correctAnswer : null,
            fibCorrectAnswers: input.type === "FIB" ? input.correctAnswers : null,
            fibCaseSensitive: input.type === "FIB" ? (input.caseSensitive ?? false) : null,
            fibBlankSpaceIndices: input.type === "FIB" ? input.blankSpaceIndices : null,
            sqModelAnswer: input.type === "SQ" ? (input.sampleAnswer ?? null) : null,
            sqMaxWordLimit: input.type === "SQ" ? (input.maxWords ?? null) : null,
        },
    };

    const actualSetId = setId === "0" ? "new" : setId;

    const { data } = await api.post<CreateQuestionResponse>(
        `/question-sets/${actualSetId}/questions`,
        payload,
    );
    return data;
};

export function useCreateQuestion(setId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (input: NewQuestionInput) => createQuestion({ setId, input }),
        onSuccess: () => {
            if (setId !== "0") {
                queryClient.invalidateQueries({ queryKey: ["questions", setId] });
            }
        },
    });
}
