import { create } from "zustand";

interface QuestionSetsState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  // We can add more local states here like selectedRows, viewMode (grid/list), etc.
}

export const useQuestionSetsStore = create<QuestionSetsState>((set) => ({
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
