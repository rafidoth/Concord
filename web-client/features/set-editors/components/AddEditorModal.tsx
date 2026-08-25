"use client";

import { useState } from "react";
import { Avatar, Button, Input, Modal, Spinner, useOverlayState } from "@heroui/react";
import { Plus } from "lucide-react";
import { useAddEditor, useUsers } from "../api";

interface AddEditorModalProps {
    setId: string;
    existingEditorIds: string[];
}

export function AddEditorModal({ setId, existingEditorIds }: AddEditorModalProps) {
    const state = useOverlayState();
    const [search, setSearch] = useState("");
    const [addedIds, setAddedIds] = useState<string[]>([]);
    const [addingId, setAddingId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const { mutate: addEditor } = useAddEditor(setId);
    const { data: users, isLoading } = useUsers();

    const handleOpen = () => {
        setSearch("");
        setAddedIds([]);
        setAddingId(null);
        setError(null);
        state.open();
    };

    const handleAdd = (userId: string) => {
        setAddingId(userId);
        setError(null);
        addEditor(userId, {
            onSuccess: () => {
                setAddedIds((prev) => [...prev, userId]);
                setAddingId(null);
            },
            onError: () => {
                setAddingId(null);
                setError("Failed to add editor. Please try again.");
            },
        });
    };

    const query = search.trim().toLowerCase();
    const excludedIds = new Set([...existingEditorIds, ...addedIds]);
    const candidates = (users ?? []).filter(
        (user) =>
            !excludedIds.has(user.id) &&
            (!query ||
                `${user.FirstName} ${user.LastName}`.toLowerCase().includes(query) ||
                user.Email.toLowerCase().includes(query))
    );

    return (
        <Modal state={state}>
            <Button variant="primary" onPress={handleOpen}>
                <Plus className="w-4 h-4" /> Add Editor
            </Button>

            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[480px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Add Editor</Modal.Heading>
                        </Modal.Header>

                        <Modal.Body className="flex flex-col gap-4">
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search people by name or email..."
                                variant="secondary"
                                aria-label="Search people"
                            />

                            {error && (
                                <p className="p-3 bg-danger-50 text-danger rounded-md text-small">
                                    {error}
                                </p>
                            )}

                            {isLoading && (
                                <div className="flex justify-center items-center py-6">
                                    <Spinner size="sm" />
                                </div>
                            )}

                            {!isLoading && candidates.length === 0 && (
                                <p className="text-default-500 text-sm text-center py-6">
                                    {query
                                        ? "No users match your search."
                                        : "Everyone is already an editor."}
                                </p>
                            )}

                            {!isLoading && candidates.length > 0 && (
                                <ul className="flex flex-col gap-1 max-h-72 overflow-y-auto">
                                    {candidates.map((user) => (
                                        <li
                                            key={user.id}
                                            className="flex items-center justify-between gap-3 p-2 rounded-lg hover:bg-default-100 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <Avatar size="sm">
                                                    <Avatar.Image src={user.AvatarUrl} />
                                                    <Avatar.Fallback>
                                                        {user.FirstName.charAt(0)}
                                                        {user.LastName.charAt(0)}
                                                    </Avatar.Fallback>
                                                </Avatar>
                                                <div className="flex flex-col">
                                                    <span className="text-medium text-foreground">
                                                        {user.FirstName} {user.LastName}
                                                    </span>
                                                    <span className="text-tiny text-default-500">
                                                        {user.Email}
                                                    </span>
                                                </div>
                                            </div>
                                            <Button
                                                variant="tertiary"
                                                size="sm"
                                                onPress={() => handleAdd(user.id)}
                                                isDisabled={addingId !== null}
                                                aria-label={`Add ${user.FirstName} ${user.LastName} as editor`}
                                            >
                                                {addingId === user.id ? (
                                                    <Spinner size="sm" />
                                                ) : (
                                                    "Add"
                                                )}
                                            </Button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </Modal.Body>

                        <Modal.Footer>
                            <Button variant="tertiary" slot="close">
                                Done
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
