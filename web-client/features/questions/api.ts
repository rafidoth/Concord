import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Question } from "./types";
import api from "@/lib/axios";

export const fetchQuestionsBySetId = async (setId: string): Promise<Question[]> => {
    const { data } = await api.get<Question[]>(`/question-sets/${setId}/questions`);
    return data;
};

export const useQuestionsBySetId = (setId: string) => {
    return useQuery({
        queryKey: ["questions", setId],
        queryFn: () => fetchQuestionsBySetId(setId),
        enabled: !!setId,
    });
};

export const updateQuestion = async (updated: Question): Promise<{ success: boolean; message: string }> => {
    const { data } = await api.put<{ success: boolean; message: string }>(
        `/questions/${updated.id}`,
        updated,
    );
    return data;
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
    const { data } = await api.delete<{ success: boolean; message: string }>(
        `/questions/${questionId}`,
    );
    return data;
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
