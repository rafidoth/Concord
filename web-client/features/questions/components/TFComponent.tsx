"use client";

import { TFQuestion } from "../types";
import { useQuestionStore } from "../store/useQuestionStore";

export function TFComponent({ question }: { question: TFQuestion }) {
    const { answers, setAnswer } = useQuestionStore();
    const answer = answers[question.id] as string | undefined;

    return (
        <div className="flex flex-col gap-3 mt-4">
            {["true", "false"].map((val) => {
                const isSelected = answer === val;

                return (
                    <label 
                        key={val}
                        className={`group flex items-center justify-between w-full p-4 border rounded-large cursor-pointer transition-all ${
                            isSelected 
                                ? "border-primary bg-primary/10" 
                                : "border-default-200 bg-content1 hover:bg-default-100"
                        }`}
                    >
                        <div className="flex items-center gap-3 w-full">
                            <div className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                                isSelected ? "border-primary" : "border-default-300 group-hover:border-default-400"
                            }`}>
                                {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                            </div>
                            <span className={`text-medium font-medium capitalize transition-colors ${isSelected ? "text-primary" : "text-foreground"}`}>
                                {val}
                            </span>
                        </div>
                        <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={val}
                            checked={isSelected}
                            onChange={(e) => setAnswer(question.id, e.target.value)}
                            className="sr-only"
                        />
                    </label>
                );
            })}
        </div>
    );
}
