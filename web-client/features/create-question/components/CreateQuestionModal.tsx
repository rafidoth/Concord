"use client";

import { useState } from "react";
import { Button, Modal, Spinner, useOverlayState } from "@heroui/react";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import type { QuestionType } from "@/features/questions/types";
import { useCreateQuestion } from "../api";
import {
    QUESTION_TYPE_OPTIONS,
    createDefaultForm,
    toNewQuestionInput,
    type CreateQuestionForm,
} from "../types";
import { BaseQuestionFields } from "./BaseQuestionFields";
import { MCQQuestionForm } from "./MCQQuestionForm";
import { FIBQuestionForm } from "./FIBQuestionForm";
import { TFQuestionForm } from "./TFQuestionForm";
import { SQQuestionForm } from "./SQQuestionForm";

function validateForm(form: CreateQuestionForm): string[] {
    const errors: string[] = [];

    if (!form.questionText.trim()) {
        errors.push("Question text is required.");
    }

    switch (form.type) {
        case "MCQ": {
            const filledChoices = form.choices.filter((choice) => choice.trim());
            if (filledChoices.length < 2) {
                errors.push("Provide at least 2 non-empty choices.");
            }
            if (!form.choices[form.correctOptionIndex]?.trim()) {
                errors.push("The marked correct choice must not be empty.");
            }
            break;
        }
        case "FIB":
            if (form.blankWordIndex === null) {
                errors.push("Mark the blank by clicking on a word in the sentence.");
            }
            if (!form.correctAnswers.trim()) {
                errors.push("At least one accepted answer is required.");
            }
            break;
        case "TF":
        case "SQ":
            break;
    }

    return errors;
}

interface CreateQuestionModalProps {
    setId: string;
}

export function CreateQuestionModal({ setId }: CreateQuestionModalProps) {
    const router = useRouter();
    const state = useOverlayState();
    const [form, setForm] = useState<CreateQuestionForm>(createDefaultForm("MCQ"));
    const [errors, setErrors] = useState<string[]>([]);

    const { mutate: createQuestion, isPending } = useCreateQuestion(setId);

    const handleTypeChange = (type: QuestionType) => {
        setForm((prev) => ({
            ...createDefaultForm(type),
            questionText: prev.questionText,
            difficulty: prev.difficulty,
        }));
        setErrors([]);
    };

    const handleSubmit = () => {
        const validationErrors = validateForm(form);
        setErrors(validationErrors);
        if (validationErrors.length > 0) return;

        createQuestion(toNewQuestionInput(form), {
            onSuccess: (data) => {
                setForm(createDefaultForm(form.type));
                setErrors([]);
                state.close();
                if (setId === "new" && data.questionSetId) {
                    router.push(`/question-sets/${data.questionSetId}`);
                }
            },
        });
    };

    return (
        <Modal state={state}>
            <Button variant="primary" onPress={state.open}>
                <Plus className="w-4 h-4" /> New Question
            </Button>

            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[620px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Create New Question</Modal.Heading>
                        </Modal.Header>

                        <Modal.Body className="flex flex-col gap-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {QUESTION_TYPE_OPTIONS.map((option) => {
                                    const Icon = option.icon;
                                    const isSelected = form.type === option.value;

                                    return (
                                        <button
                                            key={option.value}
                                            type="button"
                                            onClick={() => handleTypeChange(option.value)}
                                            aria-pressed={isSelected}
                                            className={`flex flex-col items-start gap-1 p-3 rounded-xl border text-left transition-colors cursor-pointer ${isSelected
                                                ? "border-primary bg-primary/5"
                                                : "border-default-200 hover:bg-default-100"
                                                }`}
                                        >
                                            <span className="flex items-center gap-2 text-small font-semibold text-foreground">
                                                <Icon
                                                    className={`w-4 h-4 ${isSelected
                                                        ? "text-primary"
                                                        : "text-default-400"
                                                        }`}
                                                />
                                                {option.label}
                                            </span>
                                            <span className="text-tiny text-default-500">
                                                {option.description}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {errors.length > 0 && (
                                <ul className="p-4 bg-danger-50 text-danger rounded-md text-small list-disc list-inside flex flex-col gap-1">
                                    {errors.map((error) => (
                                        <li key={error}>{error}</li>
                                    ))}
                                </ul>
                            )}

                            <BaseQuestionFields
                                questionText={form.questionText}
                                difficulty={form.difficulty}
                                isQuestionTextInvalid={
                                    errors.length > 0 && !form.questionText.trim()
                                }
                                onChange={(patch) =>
                                    setForm((prev) => ({ ...prev, ...patch }))
                                }
                            />

                            {form.type === "MCQ" && (
                                <MCQQuestionForm
                                    value={form}
                                    onChange={(patch) =>
                                        setForm((prev) => ({ ...prev, ...patch }))
                                    }
                                />
                            )}
                            {form.type === "FIB" && (
                                <FIBQuestionForm
                                    questionText={form.questionText}
                                    value={form}
                                    onChange={(patch) =>
                                        setForm((prev) => ({ ...prev, ...patch }))
                                    }
                                />
                            )}
                            {form.type === "TF" && (
                                <TFQuestionForm
                                    value={form}
                                    onChange={(patch) =>
                                        setForm((prev) => ({ ...prev, ...patch }))
                                    }
                                />
                            )}
                            {form.type === "SQ" && (
                                <SQQuestionForm
                                    value={form}
                                    onChange={(patch) =>
                                        setForm((prev) => ({ ...prev, ...patch }))
                                    }
                                />
                            )}
                        </Modal.Body>

                        <Modal.Footer>
                            <Button variant="tertiary" slot="close">
                                Cancel
                            </Button>
                            <Button
                                variant="primary"
                                onPress={handleSubmit}
                                isDisabled={isPending}
                            >
                                {isPending && <Spinner size="sm" />} Create Question
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
