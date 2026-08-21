"use client";

import { FIBQuestion } from "../types";
import { useQuestionStore } from "../store/useQuestionStore";

export function FIBComponent({ question }: { question: FIBQuestion }) {
    const { answers, setAnswer } = useQuestionStore();
    const answer = answers[question.id] as string | undefined;

    // Split text by "___" to render inputs inline. 
    const parts = question.questionText.split("___");

    return (
        <div className="flex items-center flex-wrap gap-1 text-lg mt-4 leading-loose font-medium text-foreground">
            {parts.map((part, index) => (
                <span key={index} className="flex items-center gap-1">
                    {part}
                    {index < parts.length - 1 && (
                        <input
                            aria-label="Fill in the blank"
                            className="w-32 inline-block mx-2 bg-default-100/50 border-b-2 border-default-300 px-2 py-1 text-center text-primary font-semibold focus:outline-none focus:border-primary focus:bg-default-100 transition-colors shadow-inner"
                            value={answer || ""}
                            placeholder="?"
                            onChange={(e) => setAnswer(question.id, e.target.value)}
                        />
                    )}
                </span>
            ))}
        </div>
    );
}
