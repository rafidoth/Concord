export interface QuestionSet {
    Title: string;
    Description: string;
    Visibility: string;
    CreatedBy: User; 
}


export interface User{
    FirstName: string;
    LastName: string;
}