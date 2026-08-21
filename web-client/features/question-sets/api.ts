import {useQuery} from "@tanstack/react-query";
import {QuestionSet} from "@/features/question-sets/types";


// Mock Data
const MOCK_QUESTION_SETS: QuestionSet[] = [
    {
        id: "1",
        title: "React Fundamentals",
        author: { FirstName: "Jane", LastName: "Doe", AvatarUrl: "https://i.pravatar.cc/150?u=jane" },
        visibility: "Public",
        lastModified: "2023-10-12T10:00:00Z"
    },
    {
        id: "2",
        title: "Advanced C# Concepts",
        author: { FirstName: "John", LastName: "Smith", AvatarUrl: "https://i.pravatar.cc/150?u=john" },
        visibility: "Organization",
        lastModified: "2023-10-14T14:30:00Z"
    },
    {
        id: "3",
        title: "System Design Interview Prep",
        author: { FirstName: "Alice", LastName: "Johnson", AvatarUrl: "https://i.pravatar.cc/150?u=alice" },
        visibility: "Private",
        lastModified: "2023-11-01T09:15:00Z"
    },
    {
        id: "4",
        title: "Next.js App Router Masterclass",
        author: { FirstName: "Bob", LastName: "Lee", AvatarUrl: "https://i.pravatar.cc/150?u=bob" },
        visibility: "Public",
        lastModified: "2023-11-15T16:45:00Z"
    },
    {
        id: "5",
        title: "Data Structures & Algorithms",
        author: { FirstName: "Jane", LastName: "Doe", AvatarUrl: "https://i.pravatar.cc/150?u=jane" },
        visibility: "Organization",
        lastModified: "2023-11-20T11:20:00Z"
    },
];

// Mock API Call
const fetchQuestionSets = async (): Promise<QuestionSet[]> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return MOCK_QUESTION_SETS;
};

// React Query Hook
export function useQuestionSets() {
    return useQuery({
        queryKey: ["question-sets"],
        queryFn: fetchQuestionSets,
    });
}

// Mock single fetch
const fetchQuestionSet = async (id: string): Promise<QuestionSet> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const set = MOCK_QUESTION_SETS.find((qs) => qs.id === id);
    if (!set) throw new Error("Question set not found");
    return set;
};

export function useQuestionSet(id: string) {
    return useQuery({
        queryKey: ["question-set", id],
        queryFn: () => fetchQuestionSet(id),
        enabled: !!id,
    });
}
