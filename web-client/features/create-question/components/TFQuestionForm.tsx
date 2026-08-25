"use client";

import { Label, Radio, RadioGroup } from "@heroui/react";

export interface TFFormValue {
    correctAnswer: boolean;
}

interface TFQuestionFormProps {
    value: TFFormValue;
    onChange: (patch: Partial<TFFormValue>) => void;
}

export function TFQuestionForm({ value, onChange }: TFQuestionFormProps) {
    const { correctAnswer } = value;

    return (
        <RadioGroup
            value={correctAnswer ? "true" : "false"}
            onChange={(next) => onChange({ correctAnswer: next === "true" })}
            orientation="horizontal"
            className="gap-2"
        >
            <Label>Correct Answer</Label>
            {[
                { label: "True", value: "true" },
                { label: "False", value: "false" },
            ].map((option) => (
                <Radio
                    key={option.value}
                    value={option.value}
                    aria-label={`Mark ${option.label} as correct`}
                >
                    <Radio.Content className="px-8 py-3 rounded-xl border transition-colors border-default-200 data-[selected=true]:border-primary data-[selected=true]:bg-primary/5 font-medium">
                        <Radio.Control>
                            <Radio.Indicator />
                        </Radio.Control>
                        {option.label}
                    </Radio.Content>
                </Radio>
            ))}
        </RadioGroup>
    );
}
