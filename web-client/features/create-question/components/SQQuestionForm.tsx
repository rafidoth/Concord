"use client";

import { Label, NumberField, TextArea, TextField } from "@heroui/react";

export interface SQFormValue {
    sampleAnswer: string;
    maxWords: number | null;
}

interface SQQuestionFormProps {
    value: SQFormValue;
    onChange: (patch: Partial<SQFormValue>) => void;
}

export function SQQuestionForm({ value, onChange }: SQQuestionFormProps) {
    const { sampleAnswer, maxWords } = value;

    return (
        <div className="flex flex-col gap-4">
            <NumberField
                value={maxWords ?? undefined}
                onChange={(words) => onChange({ maxWords: words })}
                minValue={10}
                maxValue={2000}
                step={10}
                variant="secondary"
                fullWidth
            >
                <Label>Word Limit (optional)</Label>
                <NumberField.Group>
                    <NumberField.DecrementButton aria-label="Decrease word limit" />
                    <NumberField.Input placeholder="No limit" />
                    <NumberField.IncrementButton aria-label="Increase word limit" />
                </NumberField.Group>
            </NumberField>

            <TextField
                value={sampleAnswer}
                onChange={(answer) => onChange({ sampleAnswer: answer })}
                variant="secondary"
                fullWidth
            >
                <Label>Sample Answer (optional)</Label>
                <TextArea
                    placeholder="A model answer shown when reviewing results..."
                    rows={3}
                />
            </TextField>
        </div>
    );
}
