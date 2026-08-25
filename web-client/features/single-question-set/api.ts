import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MOCK_QUESTION_SETS } from "../question-sets/api";
import type { QuestionSet, UpdateQuestionSet } from "../question-sets/types";

const fetchQuestionSet = async (id: string): Promise<QuestionSet> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const set = MOCK_QUESTION_SETS.find((qs: QuestionSet) => qs.id === id);
    if (!set) throw new Error("Question set not found");
    return { ...set };
};

export function useQuestionSet(id: string) {
    return useQuery({
        queryKey: ["question-set", id],
        queryFn: () => fetchQuestionSet(id),
        enabled: !!id,
    });
}

const updateQuestionSet = async (input: UpdateQuestionSet): Promise<{ success: boolean; message: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const index = MOCK_QUESTION_SETS.findIndex((qs) => qs.id === input.id);
    if (index === -1) throw new Error("Question set not found");

    const updated: QuestionSet = {
        ...MOCK_QUESTION_SETS[index],
        title: input.title.trim(),
        visibility: input.visibility,
        lastModified: new Date().toISOString(),
    };

    MOCK_QUESTION_SETS[index] = updated;
    return { success: true, message: "Question set updated successfully" };
};

export function useUpdateQuestionSet() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateQuestionSet,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["question-sets"] });
        },
    });
}
