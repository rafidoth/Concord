import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type {
    PaginatedResponse,
    QuestionSet,
    QuestionSetsQueryParams,
} from "@/features/question-sets/types";
import { VISIBILITY_OPTIONS } from "@/features/question-sets/types";

export const MOCK_QUESTION_SETS: QuestionSet[] = [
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
        visibility: "Public",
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
        visibility: "Private",
        lastModified: "2023-11-20T11:20:00Z"
    },
    {
        id: "6",
        title: "TypeScript Deep Dive",
        author: { FirstName: "Carol", LastName: "Nguyen", AvatarUrl: "https://i.pravatar.cc/150?u=carol" },
        visibility: "Public",
        lastModified: "2023-12-02T08:10:00Z"
    },
    {
        id: "7",
        title: "SQL Performance Tuning",
        author: { FirstName: "David", LastName: "Kim", AvatarUrl: "https://i.pravatar.cc/150?u=david" },
        visibility: "Unlisted",
        lastModified: "2023-12-18T13:05:00Z"
    },
    {
        id: "8",
        title: "Docker & Kubernetes Basics",
        author: { FirstName: "Emma", LastName: "Garcia", AvatarUrl: "https://i.pravatar.cc/150?u=emma" },
        visibility: "Public",
        lastModified: "2024-01-09T17:40:00Z"
    },
    {
        id: "9",
        title: "REST API Design Patterns",
        author: { FirstName: "Frank", LastName: "Muller", AvatarUrl: "https://i.pravatar.cc/150?u=frank" },
        visibility: "Public",
        lastModified: "2024-02-11T09:25:00Z"
    },
    {
        id: "10",
        title: "GraphQL In Production",
        author: { FirstName: "Grace", LastName: "Okafor", AvatarUrl: "https://i.pravatar.cc/150?u=grace" },
        visibility: "Unlisted",
        lastModified: "2024-03-05T15:55:00Z"
    },
    {
        id: "11",
        title: "AWS Serverless Architectures",
        author: { FirstName: "Henry", LastName: "Patel", AvatarUrl: "https://i.pravatar.cc/150?u=henry" },
        visibility: "Public",
        lastModified: "2024-04-19T10:30:00Z"
    },
    {
        id: "12",
        title: "Testing React Applications",
        author: { FirstName: "Isabella", LastName: "Rossi", AvatarUrl: "https://i.pravatar.cc/150?u=isabella" },
        visibility: "Private",
        lastModified: "2024-05-23T12:15:00Z"
    },
    {
        id: "13",
        title: "Microservices Communication",
        author: { FirstName: "Jack", LastName: "Chen", AvatarUrl: "https://i.pravatar.cc/150?u=jack" },
        visibility: "Public",
        lastModified: "2024-06-30T18:00:00Z"
    },
    {
        id: "14",
        title: "Security Essentials for Developers",
        author: { FirstName: "Katie", LastName: "Brown", AvatarUrl: "https://i.pravatar.cc/150?u=katie" },
        visibility: "Unlisted",
        lastModified: "2024-08-07T07:45:00Z"
    },
    {
        id: "15",
        title: "CSS Grid & Flexbox Mastery",
        author: { FirstName: "Liam", LastName: "Wilson", AvatarUrl: "https://i.pravatar.cc/150?u=liam" },
        visibility: "Public",
        lastModified: "2024-09-14T14:20:00Z"
    },
    {
        id: "16",
        title: "Go Concurrency Patterns",
        author: { FirstName: "Mia", LastName: "Santos", AvatarUrl: "https://i.pravatar.cc/150?u=mia" },
        visibility: "Private",
        lastModified: "2025-01-21T09:10:00Z"
    },
    {
        id: "17",
        title: "Machine Learning Fundamentals",
        author: { FirstName: "Noah", LastName: "Ivanov", AvatarUrl: "https://i.pravatar.cc/150?u=noah" },
        visibility: "Public",
        lastModified: "2025-03-17T16:35:00Z"
    },
    {
        id: "18",
        title: "Refactoring Legacy Code",
        author: { FirstName: "Olivia", LastName: "Martins", AvatarUrl: "https://i.pravatar.cc/150?u=olivia" },
        visibility: "Public",
        lastModified: "2025-06-05T11:50:00Z"
    },
];

export const questionSetKeys = {
    all: ["question-sets"] as const,
    list: (params: QuestionSetsQueryParams) =>
        [
            "question-sets",
            "list",
            params.page,
            params.pageSize,
            params.search,
            params.visibility,
            params.sortBy,
            params.sortDirection,
        ] as const,
};

const getFullName = (qs: QuestionSet) => `${qs.author.FirstName} ${qs.author.LastName}`;

const fetchQuestionSets = async (
    params: QuestionSetsQueryParams
): Promise<PaginatedResponse<QuestionSet>> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const search = params.search.trim().toLowerCase();

    const filtered = MOCK_QUESTION_SETS.filter((qs) => {
        const matchesSearch =
            !search ||
            qs.title.toLowerCase().includes(search) ||
            getFullName(qs).toLowerCase().includes(search);
        const matchesVisibility =
            params.visibility === "All" || qs.visibility === params.visibility;
        return matchesSearch && matchesVisibility;
    });

    const sorted = [...filtered].sort((a, b) => {
        let comparison = 0;

        switch (params.sortBy) {
            case "title":
                comparison = a.title.localeCompare(b.title);
                break;
            case "author":
                comparison = getFullName(a).localeCompare(getFullName(b));
                break;
            case "visibility":
                comparison =
                    VISIBILITY_OPTIONS.indexOf(a.visibility) -
                    VISIBILITY_OPTIONS.indexOf(b.visibility);
                break;
            case "lastModified":
                comparison =
                    new Date(a.lastModified).getTime() - new Date(b.lastModified).getTime();
                break;
        }

        return params.sortDirection === "asc" ? comparison : -comparison;
    });

    const start = (params.page - 1) * params.pageSize;
    const items = sorted.slice(start, start + params.pageSize);

    return {
        items,
        totalItemsCount: filtered.length,
        curentPageNumber: params.page,
        pageSize: params.pageSize,
        totalPagesCount: Math.max(1, Math.ceil(filtered.length / params.pageSize)),
    };
};

export function useQuestionSets(params: QuestionSetsQueryParams) {
    return useQuery({
        queryKey: questionSetKeys.list(params),
        queryFn: () => fetchQuestionSets(params),
        placeholderData: keepPreviousData,
    });
}
