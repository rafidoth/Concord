"use client";

import { useState } from "react";
import { Button, Input, Spinner } from "@heroui/react";
import { Plus } from "lucide-react";
import { useAddEditor } from "../api";

interface AddEditorFormProps {
    setId: string;
}

export function AddEditorForm({ setId }: AddEditorFormProps) {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState<string | null>(null);
    const [isError, setIsError] = useState(false);
    const { mutate: addEditor, isPending } = useAddEditor(setId);

    const handleAdd = () => {
        const trimmed = email.trim();
        if (!trimmed) {
            setMessage("Enter an email address.");
            setIsError(true);
            return;
        }

        setMessage(null);
        addEditor(trimmed, {
            onSuccess: (result) => {
                if (result.success) {
                    setEmail("");
                    setMessage(null);
                    setIsError(false);
                } else {
                    setMessage(result.message);
                    setIsError(true);
                }
            },
            onError: () => {
                setMessage("Failed to add editor. Please try again.");
                setIsError(true);
            },
        });
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
                <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            handleAdd();
                        }
                    }}
                    placeholder="Enter email address..."
                    variant="secondary"
                    aria-label="Editor email"
                    aria-invalid={isError}
                    disabled={isPending}
                />
                <Button
                    variant="primary"
                    onPress={handleAdd}
                    isDisabled={isPending || !email.trim()}
                >
                    {isPending ? <Spinner size="sm" /> : <Plus className="w-4 h-4" />} Add
                </Button>
            </div>
            {message && (
                <p className={`text-tiny ${isError ? "text-danger" : "text-success"}`}>
                    {message}
                </p>
            )}
        </div>
    );
}
