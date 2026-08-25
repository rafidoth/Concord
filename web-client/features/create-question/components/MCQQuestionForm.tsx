"use client";

import { Button, Input, Label, Radio, RadioGroup } from "@heroui/react";
import { Plus, Trash2 } from "lucide-react";

export interface MCQFormValue {
    choices: string[];
    correctOptionIndex: number;
}

interface MCQQuestionFormProps {
    value: MCQFormValue;
    onChange: (patch: Partial<MCQFormValue>) => void;
}

export function MCQQuestionForm({ value, onChange }: MCQQuestionFormProps) {
    const { choices, correctOptionIndex } = value;

    const setChoice = (index: number, text: string) => {
        onChange({ choices: choices.map((choice, i) => (i === index ? text : choice)) });
    };

    const addChoice = () => {
        onChange({ choices: [...choices, ""] });
    };

    const removeChoice = (index: number) => {
        if (choices.length <= 2) return;

        const nextChoices = choices.filter((_, i) => i !== index);
        const nextCorrect =
            correctOptionIndex === index
                ? 0
                : correctOptionIndex > index
                  ? correctOptionIndex - 1
                  : correctOptionIndex;

        onChange({ choices: nextChoices, correctOptionIndex: nextCorrect });
    };

    return (
        <div className="flex flex-col gap-3">
            <p className="text-small text-default-500">
                Select the circle next to the correct choice.
            </p>

            <RadioGroup
                value={String(correctOptionIndex)}
                onChange={(next) => onChange({ correctOptionIndex: Number(next) })}
                className="flex flex-col gap-2"
            >
                <Label className="sr-only">Correct choice</Label>
                {choices.map((choice, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <Radio value={String(index)} aria-label={`Mark choice ${index + 1} as correct`}>
                            <Radio.Content className="p-3 rounded-xl border border-default-200 transition-colors data-[selected=true]:border-primary data-[selected=true]:bg-primary/5">
                                <Radio.Control>
                                    <Radio.Indicator />
                                </Radio.Control>
                            </Radio.Content>
                        </Radio>

                        <Input
                            value={choice}
                            onChange={(e) => setChoice(index, e.target.value)}
                            placeholder={`Choice ${index + 1}`}
                            variant="secondary"
                            className="flex-1"
                            aria-label={`Choice ${index + 1}`}
                        />

                        <Button
                            isIconOnly
                            variant="tertiary"
                            size="sm"
                            isDisabled={choices.length <= 2}
                            onPress={() => removeChoice(index)}
                            aria-label={`Remove choice ${index + 1}`}
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </div>
                ))}
            </RadioGroup>

            <Button
                variant="tertiary"
                size="sm"
                onPress={addChoice}
                className="self-start"
                isDisabled={choices.length >= 8}
            >
                <Plus className="w-4 h-4" /> Add Choice
            </Button>
        </div>
    );
}
