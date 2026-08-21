"use client";

import {MCQQuestion} from "../types";
import {useQuestionStore} from "../store/useQuestionStore";

export function MCQComponent({question}: { question: MCQQuestion }) {
    const {answers, setAnswer} = useQuestionStore();
    const answer = answers[question.id] as string | undefined;

    return (
        <div className="flex flex-col gap-3 mt-4">
            {question.choices.map((choice, index) => {
                const value = index.toString();
                const isSelected = answer === value;

                return (
                    <label
                        key={choice}
                        className={`group flex items-center justify-between w-full p-4 border rounded-xl cursor-pointer transition-all ${
                            isSelected
                                ? "bg-secondary text-white"
                                : "border-default-200 bg-content1 hover:bg-secondary/20"
                        }`}
                    >
                        <div className="flex items-center gap-3 w-full">
                            <div
                                className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                                    isSelected ? "border-primary" : "border-default-300 group-hover:border-default-400"
                                }`}>
                                {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary"/>}
                            </div>
                            <span
                                className={`text-medium font-medium transition-colors ${isSelected ? "" : "text-foreground"}`}>
                                {choice}
                            </span>
                        </div>
                        <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={value}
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
