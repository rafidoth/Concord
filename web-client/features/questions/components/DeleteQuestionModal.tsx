"use client";

import { Button, Modal, Spinner, useOverlayState } from "@heroui/react";
import { Trash2 } from "lucide-react";
import { useDeleteQuestion } from "../api";

interface DeleteQuestionModalProps {
    questionId: string;
    setId: string;
}

export function DeleteQuestionModal({ questionId, setId }: DeleteQuestionModalProps) {
    const state = useOverlayState();
    const { mutate: deleteQuestion, isPending } = useDeleteQuestion(setId);

    const handleDelete = () => {
        deleteQuestion(questionId, {
            onSuccess: () => state.close(),
        });
    };

    return (
        <Modal state={state}>
            <Button
                isIconOnly variant="tertiary" size="sm"
                onPress={state.open}
                aria-label="Delete question"
                className="text-danger"
            >
                <Trash2 className="w-4 h-4" />
            </Button>

            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[400px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Delete Question</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <p className="text-default-600">
                                Are you sure you want to delete this question? This action cannot be undone.
                            </p>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="tertiary" slot="close">Cancel</Button>
                            <Button variant="primary" className="bg-danger text-white hover:bg-danger-600" onPress={handleDelete} isDisabled={isPending}>
                                {isPending && <Spinner size="sm" />} Delete
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
