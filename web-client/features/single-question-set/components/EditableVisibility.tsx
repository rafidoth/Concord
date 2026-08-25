"use client";

import { useState } from "react";
import { Chip, Label, ListBox, Select, Spinner } from "@heroui/react";
import type { QuestionSet, QuestionSetVisibility } from "@/features/question-sets/types";
import { VISIBILITY_OPTIONS } from "@/features/question-sets/types";
import { useUpdateQuestionSet } from "../api";

const visibilityColorMap: Record<QuestionSetVisibility, "success" | "danger" | "warning"> = {
    Public: "success",
    Private: "danger",
    Unlisted: "warning",
};

interface EditableVisibilityProps {
    questionSet: QuestionSet;
}

export function EditableVisibility({ questionSet }: EditableVisibilityProps) {
    const [error, setError] = useState<string | null>(null);
    const { mutate, isPending } = useUpdateQuestionSet();

    const handleChange = (key: React.Key | React.Key[] | null) => {
        if (key == null || Array.isArray(key)) return;

        const visibility = String(key) as QuestionSetVisibility;
        if (visibility === questionSet.visibility) return;
        if (!VISIBILITY_OPTIONS.includes(visibility)) return;

        setError(null);
        mutate(
            {
                id: questionSet.id,
                title: questionSet.title,
                visibility,
            },
            {
                onError: () => {
                    setError("Failed to update visibility. Please try again.");
                },
            }
        );
    };

    return (
        <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-2">
                {isPending && <Spinner size="sm" />}
                <Select
                    value={questionSet.visibility}
                    onChange={handleChange}
                    isDisabled={isPending}
                    aria-label="Question set visibility"
                    className="w-[160px]"
                    variant="secondary"
                >
                    <Label className="sr-only">Visibility</Label>
                    <Select.Trigger className="min-h-0 h-auto p-0 border-0 bg-transparent shadow-none">
                        <Select.Value>
                            {() => (
                                <Chip
                                    color={visibilityColorMap[questionSet.visibility] ?? "default"}
                                    variant="primary"
                                    className="cursor-pointer"
                                >
                                    {questionSet.visibility}
                                </Chip>
                            )}
                        </Select.Value>
                        <Select.Indicator className="text-default-400 size-3.5" />
                    </Select.Trigger>
                    <Select.Popover>
                        <ListBox>
                            {VISIBILITY_OPTIONS.map((option) => (
                                <ListBox.Item key={option} id={option} textValue={option}>
                                    <div className="flex items-center gap-2">
                                        <Chip
                                            color={visibilityColorMap[option]}
                                            variant="primary"
                                            className="pointer-events-none"
                                        >
                                            {option}
                                        </Chip>
                                    </div>
                                    <ListBox.ItemIndicator />
                                </ListBox.Item>
                            ))}
                        </ListBox>
                    </Select.Popover>
                </Select>
            </div>
            {error && <p className="text-tiny text-danger">{error}</p>}
        </div>
    );
}
