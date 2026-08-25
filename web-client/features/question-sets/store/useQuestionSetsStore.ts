import { create } from "zustand";
import type {
    QuestionSetSortField,
    QuestionSetVisibility,
    SortDirection,
} from "../types";

interface QuestionSetsState {
    page: number;
    pageSize: number;
    search: string;
    visibility: QuestionSetVisibility | "All";
    sortBy: QuestionSetSortField;
    sortDirection: SortDirection;
    setPage: (page: number) => void;
    setSearch: (search: string) => void;
    setVisibility: (visibility: QuestionSetVisibility | "All") => void;
    toggleSort: (field: QuestionSetSortField) => void;
    reset: () => void;
}

const DEFAULT_STATE = {
    page: 1,
    pageSize: 15,
    search: "",
    visibility: "All" as QuestionSetVisibility | "All",
    sortBy: "lastModified" as QuestionSetSortField,
    sortDirection: "desc" as SortDirection,
};

export const useQuestionSetsStore = create<QuestionSetsState>((set) => ({
    ...DEFAULT_STATE,
    setPage: (page) => set({ page }),
    setSearch: (search) => set({ search, page: 1 }),
    setVisibility: (visibility) => set({ visibility, page: 1 }),
    toggleSort: (field) =>
        set((state) => ({
            sortBy: field,
            sortDirection:
                state.sortBy === field
                    ? state.sortDirection === "asc"
                        ? "desc"
                        : "asc"
                    : "asc",
            page: 1,
        })),
    reset: () => set({ ...DEFAULT_STATE }),
}));
