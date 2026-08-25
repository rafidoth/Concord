import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { EditorUser } from "./types";

export const MOCK_USERS: EditorUser[] = [
    { id: "u1", FirstName: "John", LastName: "Smith", Email: "john.smith@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=john" },
    { id: "u2", FirstName: "Alice", LastName: "Johnson", Email: "alice.johnson@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=alice" },
    { id: "u3", FirstName: "Bob", LastName: "Lee", Email: "bob.lee@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=bob" },
    { id: "u4", FirstName: "Carol", LastName: "Nguyen", Email: "carol.nguyen@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=carol" },
    { id: "u5", FirstName: "David", LastName: "Kim", Email: "david.kim@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=david" },
    { id: "u6", FirstName: "Emma", LastName: "Garcia", Email: "emma.garcia@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=emma" },
    { id: "u7", FirstName: "Frank", LastName: "Muller", Email: "frank.muller@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=frank" },
    { id: "u8", FirstName: "Grace", LastName: "Okafor", Email: "grace.okafor@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=grace" },
];

export const MOCK_SET_EDITORS: Record<string, EditorUser[]> = {
    "1": [
        { id: "u2", FirstName: "Alice", LastName: "Johnson", Email: "alice.johnson@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=alice" },
        { id: "u3", FirstName: "Bob", LastName: "Lee", Email: "bob.lee@example.com", AvatarUrl: "https://i.pravatar.cc/150?u=bob" },
    ],
};

const fetchEditors = async (setId: string): Promise<EditorUser[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [...(MOCK_SET_EDITORS[setId] ?? [])];
};

export function useEditors(setId: string) {
    return useQuery({
        queryKey: ["question-set-editors", setId],
        queryFn: () => fetchEditors(setId),
        enabled: !!setId,
    });
}

const addEditor = async (
    setId: string,
    email: string
): Promise<{ success: boolean; message: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const normalizedEmail = email.trim().toLowerCase();
    const user = MOCK_USERS.find((u) => u.Email.toLowerCase() === normalizedEmail);

    if (!user) {
        return {
            success: false,
            message: `No user found with email "${email.trim()}".`,
        };
    }

    const editors = MOCK_SET_EDITORS[setId] ?? [];
    if (editors.some((editor) => editor.id === user.id)) {
        return {
            success: false,
            message: "User is already an editor of this set.",
        };
    }

    MOCK_SET_EDITORS[setId] = [...editors, user];
    return { success: true, message: "Editor added successfully" };
};

export function useAddEditor(setId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (email: string) => addEditor(setId, email),
        onSuccess: (result) => {
            if (result.success) {
                queryClient.invalidateQueries({ queryKey: ["question-set-editors", setId] });
            }
        },
    });
}

const removeEditor = async (setId: string, userId: string): Promise<{ success: boolean; message: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const editors = MOCK_SET_EDITORS[setId] ?? [];
    MOCK_SET_EDITORS[setId] = editors.filter((editor) => editor.id !== userId);
    return { success: true, message: "Editor removed successfully" };
};

export function useRemoveEditor(setId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (userId: string) => removeEditor(setId, userId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["question-set-editors", setId] });
        },
    });
}
