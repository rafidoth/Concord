export type QuestionType = "MCQ" | "FIB" | "TF" | "SQ";
export type QuestionDifficulty = "Easy" | "Medium" | "Hard";

export interface BaseQuestion {
    id: string;
    questionText: string;
    difficulty: QuestionDifficulty;
    position: number;
    type: QuestionType;
}

export interface MCQQuestion extends BaseQuestion {
    type: "MCQ";
    choices: string[];
    correctOptionIndices: number;
}

export interface FIBQuestion extends BaseQuestion {
    type: "FIB";
    blankSpaceIndices: number;
    correctAnswers: string[];
    caseSensitive?: boolean;
}

export interface TFQuestion extends BaseQuestion {
    type: "TF";
    correctAnswer: boolean;
}

export interface SQQuestion extends BaseQuestion {
    type: "SQ";
    sampleAnswer?: string;
    maxWords?: number;
}

export type Question = MCQQuestion | FIBQuestion | TFQuestion | SQQuestion;
