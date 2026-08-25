"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Input, Spinner } from "@heroui/react";
import { Check, Pencil, X } from "lucide-react";
import type { QuestionSet } from "@/features/question-sets/types";
import { useUpdateQuestionSet } from "../api";

interface EditableTitleProps {
    questionSet: QuestionSet;
}

export function EditableTitle({ questionSet }: EditableTitleProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(questionSet.title);
    const [error, setError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const { mutate, isPending } = useUpdateQuestionSet();

    useEffect(() => {
        if (!isEditing) return;
        inputRef.current?.focus();
        inputRef.current?.select();
    }, [isEditing]);

    const startEditing = () => {
        setDraft(questionSet.title);
        setError(null);
        setIsEditing(true);
    };

    const cancel = () => {
        setDraft(questionSet.title);
        setError(null);
        setIsEditing(false);
    };

    const save = () => {
        const nextTitle = draft.trim();
        if (!nextTitle) {
            setError("Title cannot be empty.");
            return;
        }
        if (nextTitle === questionSet.title) {
            setIsEditing(false);
            setError(null);
            return;
        }

        mutate(
            {
                id: questionSet.id,
                title: nextTitle,
                visibility: questionSet.visibility,
            },
            {
                onSuccess: () => {
                    setIsEditing(false);
                    setError(null);
                },
                onError: () => {
                    setError("Failed to update title. Please try again.");
                },
            }
        );
    };

    if (isEditing) {
        return (
            <div className="flex flex-col gap-2 w-full">
                <div className="flex items-center gap-2">
                    <Input
                        ref={inputRef}
                        value={draft}
                        onChange={(e) => {
                            setDraft(e.target.value);
                            if (error) setError(null);
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                save();
                            }
                            if (e.key === "Escape") {
                                e.preventDefault();
                                cancel();
                            }
                        }}
                        disabled={isPending}
                        aria-label="Question set title"
                        aria-invalid={!!error}
                        className="flex-1 text-3xl font-bold tracking-tight"
                        variant="secondary"
                    />
                    <Button
                        isIconOnly
                        variant="primary"
                        size="sm"
                        onPress={save}
                        isDisabled={isPending}
                        aria-label="Save title"
                    >
                        {isPending ? <Spinner size="sm" /> : <Check className="w-4 h-4" />}
                    </Button>
                    <Button
                        isIconOnly
                        variant="tertiary"
                        size="sm"
                        onPress={cancel}
                        isDisabled={isPending}
                        aria-label="Cancel title edit"
                    >
                        <X className="w-4 h-4" />
                    </Button>
                </div>
                {error && <p className="text-small text-danger">{error}</p>}
            </div>
        );
    }

    return (
        <div className="group flex items-start gap-2">
            <h1 className="text-3xl font-bold tracking-tight leading-tight">{questionSet.title}</h1>
            <Button
                isIconOnly
                variant="tertiary"
                size="sm"
                onPress={startEditing}
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity mt-1 shrink-0"
                aria-label="Edit title"
            >
                <Pencil className="w-4 h-4" />
            </Button>
        </div>
    );
}
