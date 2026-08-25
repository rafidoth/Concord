"use client";

import { useState } from "react";
import { Button, Modal, Spinner, useOverlayState } from "@heroui/react";
import { Pencil } from "lucide-react";
import type { Question } from "../types";
import { useUpdateQuestion } from "../api";
import {
    questionToForm,
    toNewQuestionInput,
    type CreateQuestionForm,
} from "@/features/create-question/types";
import { BaseQuestionFields } from "@/features/create-question/components/BaseQuestionFields";
import { MCQQuestionForm } from "@/features/create-question/components/MCQQuestionForm";
import { FIBQuestionForm } from "@/features/create-question/components/FIBQuestionForm";
import { TFQuestionForm } from "@/features/create-question/components/TFQuestionForm";
import { SQQuestionForm } from "@/features/create-question/components/SQQuestionForm";

// Reuse the same validateForm logic from CreateQuestionModal
function validateForm(form: CreateQuestionForm): string[] {
    const errors: string[] = [];
    if (!form.questionText.trim()) errors.push("Question text is required.");
    switch (form.type) {
        case "MCQ": {
            const filled = form.choices.filter((c) => c.trim());
            if (filled.length < 2) errors.push("Provide at least 2 non-empty choices.");
            if (!form.choices[form.correctOptionIndex]?.trim())
                errors.push("The marked correct choice must not be empty.");
            break;
        }
        case "FIB":
            if (form.blankWordIndex === null)
                errors.push("Mark the blank by clicking on a word.");
            if (!form.correctAnswers.trim())
                errors.push("At least one accepted answer is required.");
            break;
    }
    return errors;
}

interface EditQuestionModalProps {
    question: Question;
    setId: string;
}

export function EditQuestionModal({ question, setId }: EditQuestionModalProps) {
    const state = useOverlayState();
    const [form, setForm] = useState<CreateQuestionForm>(questionToForm(question));
    const [errors, setErrors] = useState<string[]>([]);
    const { mutate: updateQuestion, isPending } = useUpdateQuestion(setId);

    const handleOpen = () => {
        setForm(questionToForm(question)); // Reset to latest data on open
        setErrors([]);
        state.open();
    };

    const handleSubmit = () => {
        const validationErrors = validateForm(form);
        setErrors(validationErrors);
        if (validationErrors.length > 0) return;

        const input = toNewQuestionInput(form);
        const updated: Question = {
            ...input,
            id: question.id,
            position: question.position,
        } as Question;

        updateQuestion(updated, {
            onSuccess: () => {
                setErrors([]);
                state.close();
            },
        });
    };

    return (
        <Modal state={state}>
            <Button
                isIconOnly variant="tertiary" size="sm"
                onPress={handleOpen}
                aria-label="Edit question"
            >
                <Pencil className="w-4 h-4" />
            </Button>

            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[620px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Edit Question</Modal.Heading>
                        </Modal.Header>

                        <Modal.Body className="flex flex-col gap-5">
                            {/* Show type as read-only label */}
                            <div className="px-3 py-2 rounded-xl border border-default-200 bg-default-50/50">
                                <span className="text-small text-default-500">Type: </span>
                                <span className="text-small font-semibold">{question.type}</span>
                            </div>

                            {errors.length > 0 && (
                                <ul className="p-4 bg-danger-50 text-danger rounded-md text-small list-disc list-inside flex flex-col gap-1">
                                    {errors.map((e) => <li key={e}>{e}</li>)}
                                </ul>
                            )}

                            <BaseQuestionFields
                                questionText={form.questionText}
                                difficulty={form.difficulty}
                                isQuestionTextInvalid={errors.length > 0 && !form.questionText.trim()}
                                onChange={(patch) => setForm((prev) => ({ ...prev, ...patch }))}
                            />

                            {form.type === "MCQ" && (
                                <MCQQuestionForm value={form} onChange={(patch) => setForm((prev) => ({ ...prev, ...patch }))} />
                            )}
                            {form.type === "FIB" && (
                                <FIBQuestionForm questionText={form.questionText} value={form} onChange={(patch) => setForm((prev) => ({ ...prev, ...patch }))} />
                            )}
                            {form.type === "TF" && (
                                <TFQuestionForm value={form} onChange={(patch) => setForm((prev) => ({ ...prev, ...patch }))} />
                            )}
                            {form.type === "SQ" && (
                                <SQQuestionForm value={form} onChange={(patch) => setForm((prev) => ({ ...prev, ...patch }))} />
                            )}
                        </Modal.Body>

                        <Modal.Footer>
                            <Button variant="tertiary" slot="close">Cancel</Button>
                            <Button variant="primary" onPress={handleSubmit} isDisabled={isPending}>
                                {isPending && <Spinner size="sm" />} Save Changes
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
