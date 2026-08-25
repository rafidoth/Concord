"use client";

import { FIBQuestion } from "../types";
import { useQuestionStore } from "../store/useQuestionStore";

export function FIBComponent({ question }: { question: FIBQuestion }) {
    const { answers, setAnswer } = useQuestionStore();
    const answer = answers[question.id] as string | undefined;
    const words = question.questionText.split(" ");

    return (
        <div className="flex items-center flex-wrap gap-1 text-lg mt-4 leading-loose font-medium text-foreground">
            {words.map((word, index) => {
                if (index === question.blankSpaceIndices) {
                    return (
                        <span key={index} className="flex items-center">
                            <input
                                aria-label="Fill in the blank"
                                className="w-32 inline-block mx-1 bg-default-100/50 border-b-2 border-default-300 px-2 py-1 text-center text-primary font-semibold focus:outline-none focus:border-primary focus:bg-default-100 transition-colors shadow-inner"
                                value={answer || ""}
                                placeholder="?"
                                onChange={(e) => setAnswer(question.id, e.target.value)}
                            />
                        </span>
                    );
                }
                return <span key={index}>{word}</span>;
            })}
        </div>
    );
}
