import {
    CircleCheck,
    ListChecks,
    PenLine,
    TextCursorInput,
    type LucideIcon,
} from "lucide-react";
import type {
    QuestionDifficulty,
    QuestionType,
} from "@/features/questions/types";
import type {
    FIBQuestion,
    MCQQuestion,
    SQQuestion,
    TFQuestion,
    Question,
} from "@/features/questions/types";

export interface BaseQuestionForm {
    questionText: string;
    difficulty: QuestionDifficulty;
}


export interface MCQQuestionForm extends BaseQuestionForm {
    type: "MCQ";
    choices: string[];
    correctOptionIndex: number;
}

export interface FIBQuestionForm extends BaseQuestionForm {
    type: "FIB";
    blankWordIndex: number | null;
    correctAnswers: string;
}

export interface TFQuestionForm extends BaseQuestionForm {
    type: "TF";
    correctAnswer: boolean;
}

export interface SQQuestionForm extends BaseQuestionForm {
    type: "SQ";
    sampleAnswer: string;
    maxWords: number | null;
}

export type CreateQuestionForm =
    MCQQuestionForm | FIBQuestionForm | TFQuestionForm | SQQuestionForm;

export type NewQuestionInput =
    | Omit<MCQQuestion, "id" | "position">
    | Omit<FIBQuestion, "id" | "position">
    | Omit<TFQuestion, "id" | "position">
    | Omit<SQQuestion, "id" | "position">;

export interface QuestionTypeOption {
    value: QuestionType;
    label: string;
    description: string;
    icon: LucideIcon;
}

export const QUESTION_TYPE_OPTIONS: QuestionTypeOption[] = [
    {
        value: "MCQ",
        label: "Multiple Choice",
        description: "One correct answer from a list of choices",
        icon: ListChecks,
    },
    {
        value: "FIB",
        label: "Fill in the Blank",
        description: "A sentence with one missing word",
        icon: TextCursorInput,
    },
    {
        value: "TF",
        label: "True / False",
        description: "A statement that is either true or false",
        icon: CircleCheck,
    },
    {
        value: "SQ",
        label: "Short Question",
        description: "A free-text answer with an optional word limit",
        icon: PenLine,
    },
];

export const DIFFICULTY_OPTIONS: QuestionDifficulty[] = [
    "Easy",
    "Medium",
    "Hard",
];

export function createDefaultForm(type: QuestionType): CreateQuestionForm {
    const base = { questionText: "", difficulty: "Easy" as QuestionDifficulty };

    switch (type) {
        case "MCQ":
            return {
                ...base,
                type: "MCQ",
                choices: ["", "", "", ""],
                correctOptionIndex: 0,
            };
        case "FIB":
            return { ...base, type: "FIB", blankWordIndex: null, correctAnswers: "" };
        case "TF":
            return { ...base, type: "TF", correctAnswer: true };
        case "SQ":
            return { ...base, type: "SQ", sampleAnswer: "", maxWords: null };
    }
}

export function toNewQuestionInput(form: CreateQuestionForm): NewQuestionInput {
    const { questionText, difficulty } = form;

    switch (form.type) {
        case "MCQ":
            return {
                type: "MCQ",
                questionText,
                difficulty,
                choices: form.choices.map((choice) => choice.trim()),
                correctOptionIndices: form.correctOptionIndex,
            };
        case "FIB":
            return {
                type: "FIB",
                questionText,
                difficulty,
                blankSpaceIndices: form.blankWordIndex ?? 0,
                correctAnswers: form.correctAnswers
                    .split(",")
                    .map((answer) => answer.trim())
                    .filter(Boolean),
            };
        case "TF":
            return {
                type: "TF",
                questionText,
                difficulty,
                correctAnswer: form.correctAnswer,
            };
        case "SQ":
            return {
                type: "SQ",
                questionText,
                difficulty,
                sampleAnswer: form.sampleAnswer.trim() || undefined,
                maxWords: form.maxWords ?? undefined,
            };
    }
}

export function questionToForm(question: Question): CreateQuestionForm {
    const base = {
        questionText: question.questionText,
        difficulty: question.difficulty,
    };

    switch (question.type) {
        case "MCQ":
            return {
                ...base,
                type: "MCQ",
                choices: [...question.choices],
                correctOptionIndex: question.correctOptionIndices,
            };
        case "FIB":
            return {
                ...base,
                type: "FIB",
                blankWordIndex: question.blankSpaceIndices,
                correctAnswers: question.correctAnswers.join(", "),
            };
        case "TF":
            return {
                ...base,
                type: "TF",
                correctAnswer: question.correctAnswer,
            };
        case "SQ":
            return {
                ...base,
                type: "SQ",
                sampleAnswer: question.sampleAnswer ?? "",
                maxWords: question.maxWords ?? null,
            };
    }
}
