"use client";

import { Label, ListBox, Select, TextArea, TextField } from "@heroui/react";
import type { QuestionDifficulty } from "@/features/questions/types";
import { DIFFICULTY_OPTIONS } from "../types";

interface BaseQuestionFieldsProps {
    questionText: string;
    difficulty: QuestionDifficulty;
    isQuestionTextInvalid?: boolean;
    onChange: (patch: { questionText?: string; difficulty?: QuestionDifficulty }) => void;
}

export function BaseQuestionFields({
    questionText,
    difficulty,
    isQuestionTextInvalid,
    onChange,
}: BaseQuestionFieldsProps) {
    return (
        <div className="flex flex-col gap-4">
            <TextField
                value={questionText}
                onChange={(text) => onChange({ questionText: text })}
                isInvalid={isQuestionTextInvalid}
                variant="secondary"
                fullWidth
            >
                <Label>Question</Label>
                <TextArea placeholder="Type your question here..." rows={2} />
            </TextField>

            <Select
                value={difficulty}
                onChange={(key) => onChange({ difficulty: key as QuestionDifficulty })}
                variant="secondary"
                fullWidth
            >
                <Label>Difficulty</Label>
                <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                    <ListBox>
                        {DIFFICULTY_OPTIONS.map((option) => (
                            <ListBox.Item key={option} id={option} textValue={option}>
                                {option}
                                <ListBox.ItemIndicator />
                            </ListBox.Item>
                        ))}
                    </ListBox>
                </Select.Popover>
            </Select>
        </div>
    );
}
