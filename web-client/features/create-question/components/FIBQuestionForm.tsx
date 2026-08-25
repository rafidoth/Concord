"use client";

import { useEffect, useMemo } from "react";
import { Input, Label, TextField } from "@heroui/react";

export interface FIBFormValue {
    blankWordIndex: number | null;
    correctAnswers: string;
}

interface FIBQuestionFormProps {
    questionText: string;
    value: FIBFormValue;
    onChange: (patch: Partial<FIBFormValue>) => void;
}

export function FIBQuestionForm({ questionText, value, onChange }: FIBQuestionFormProps) {
    const { blankWordIndex, correctAnswers } = value;

    const words = useMemo(
        () => questionText.trim().split(/\s+/).filter(Boolean),
        [questionText]
    );

    // Reset the blank when the sentence is edited and the marked word no longer exists
    useEffect(() => {
        if (blankWordIndex !== null && blankWordIndex >= words.length) {
            onChange({ blankWordIndex: null });
        }
    }, [blankWordIndex, words.length, onChange]);

    const toggleBlank = (index: number) => {
        onChange({ blankWordIndex: blankWordIndex === index ? null : index });
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
                <p className="text-small text-default-500">
                    Click on a word below to mark it as the blank.
                </p>
                <div className="flex flex-wrap items-center gap-1.5 min-h-12 p-3 rounded-xl border border-default-200 bg-default-50/50 text-medium font-medium text-foreground leading-loose">
                    {words.length > 0 ? (
                        words.map((word, index) => {
                            const isBlank = blankWordIndex === index;

                            return (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => toggleBlank(index)}
                                    className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                                        isBlank
                                            ? "bg-primary/10 text-primary border-b-2 border-primary font-semibold"
                                            : "hover:bg-default-100"
                                    }`}
                                    aria-label={`${isBlank ? "Remove blank from" : "Mark as blank"} "${word}"`}
                                    aria-pressed={isBlank}
                                >
                                    {isBlank ? "_____" : word}
                                </button>
                            );
                        })
                    ) : (
                        <span className="text-default-400">
                            Start typing your sentence above to mark the blank.
                        </span>
                    )}
                </div>
            </div>

            <TextField
                value={correctAnswers}
                onChange={(answers) => onChange({ correctAnswers: answers })}
                variant="secondary"
                fullWidth
            >
                <Label>Accepted Answers</Label>
                <Input placeholder="e.g. useState, setState" />
            </TextField>
            <p className="text-tiny text-default-400 -mt-2">
                Separate multiple accepted answers with commas.
            </p>
        </div>
    );
}
