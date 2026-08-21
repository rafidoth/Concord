export interface QuestionSet {
    id: string;
    title: string;
    author: AuthorUser;
    visibility: "Public" | "Private" | "Organization";
    lastModified: string; // ISO date string
}


export interface AuthorUser {
    FirstName: string;
    LastName: string;
    AvatarUrl: string;
}


