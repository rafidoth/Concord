"use client";

import { SQQuestion } from "../types";
import { useQuestionStore } from "../store/useQuestionStore";

export function SQComponent({ question }: { question: SQQuestion }) {
    const { answers, setAnswer } = useQuestionStore();
    const answer = (answers[question.id] as string) || "";

    const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;
    const maxWords = question.maxWords;
    const isOverLimit = maxWords && wordCount > maxWords;

    return (
        <div className="mt-4 flex flex-col gap-3">
            <div className="relative w-full">
                <textarea
                    className={`w-full bg-default-100 hover:bg-default-200 border-2 rounded-xl p-4 min-h-[140px] text-medium focus:outline-none focus:bg-content1 transition-colors ${
                        isOverLimit 
                            ? 'border-danger focus:border-danger' 
                            : 'border-transparent focus:border-primary'
                    }`}
                    placeholder="Type your comprehensive answer here..."
                    value={answer}
                    onChange={(e) => setAnswer(question.id, e.target.value)}
                    rows={5}
                />
            </div>
            {maxWords && (
                <div className="flex justify-end items-center">
                    <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                        isOverLimit ? 'bg-danger-100 text-danger-700' : 'bg-default-100 text-default-600'
                    }`}>
                        {wordCount} / {maxWords} words
                    </span>
                </div>
            )}
        </div>
    );
}
