export const VISIBILITY_OPTIONS: QuestionSetVisibility[] = [
    "Public",
    "Private",
    "Unlisted",
];
export type QuestionSetVisibility = "Public" | "Private" | "Unlisted";

export interface QuestionSet {
    id: string;
    title: string;
    author: AuthorUser;
    visibility: QuestionSetVisibility;
    lastModified: string;
}

export type UpdateQuestionSet = Omit<QuestionSet, "author" | "lastModified">;

export interface AuthorUser {
    FirstName: string;
    LastName: string;
    AvatarUrl: string;
}

export type QuestionSetSortField = "title" | "author" | "visibility" | "lastModified";
export type SortDirection = "asc" | "desc";

export interface QuestionSetsQueryParams {
    page: number;
    pageSize: number;
    search: string;
    visibility: QuestionSetVisibility | "All";
    sortBy: QuestionSetSortField;
    sortDirection: SortDirection;
}


export interface PaginatedResponse<T> {
    items: T[];
    totalItemsCount: number;
    curentPageNumber: number;
    pageSize: number;
    totalPagesCount: number;
}
