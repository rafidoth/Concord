"use client";

import { useState } from "react";
import { Avatar, Button, Chip, Popover, Spinner } from "@heroui/react";
import { Share2, Trash2 } from "lucide-react";
import type { QuestionSet } from "@/features/question-sets/types";
import { useEditors, useRemoveEditor } from "../api";
import { AddEditorModal } from "./AddEditorModal";

interface SharePopoverProps {
    questionSet: QuestionSet;
}

export function SharePopover({ questionSet }: SharePopoverProps) {
    const { data: editors, isLoading, error } = useEditors(questionSet.id);
    const { mutate: removeEditor, isPending: isRemoving } = useRemoveEditor(questionSet.id);
    const [removingId, setRemovingId] = useState<string | null>(null);
    const [removeError, setRemoveError] = useState<string | null>(null);

    const handleRemove = (userId: string) => {
        setRemovingId(userId);
        setRemoveError(null);
        removeEditor(userId, {
            onSuccess: () => setRemovingId(null),
            onError: () => {
                setRemovingId(null);
                setRemoveError("Failed to remove editor. Please try again.");
            },
        });
    };

    return (
        <Popover>
            <Popover.Trigger>
                <Button variant="secondary" size="sm">
                    <Share2 className="w-4 h-4" /> Share
                </Button>
            </Popover.Trigger>

            <Popover.Content className="w-[380px]">
                <Popover.Arrow />
                <Popover.Dialog>
                    <Popover.Heading className="text-large font-semibold">
                        Share
                    </Popover.Heading>

                    <div className="flex flex-col gap-4 mt-2">
                        <p className="text-small text-default-500">
                            People with editing access can modify this question set.
                        </p>

                        {/* Owner row (pinned, not removable) */}
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <Avatar.Image src={questionSet.author.AvatarUrl} />
                                    <Avatar.Fallback>
                                        {questionSet.author.FirstName.charAt(0)}
                                        {questionSet.author.LastName.charAt(0)}
                                    </Avatar.Fallback>
                                </Avatar>
                                <div className="flex flex-col">
                                    <span className="text-medium font-medium text-foreground">
                                        {questionSet.author.FirstName} {questionSet.author.LastName}
                                    </span>
                                    <span className="text-tiny text-default-500">Owner</span>
                                </div>
                            </div>
                            <Chip color="accent" variant="primary">
                                Owner
                            </Chip>
                        </div>

                        <hr className="border-divider" />

                        {isLoading && (
                            <div className="flex justify-center items-center py-4">
                                <Spinner size="sm" />
                            </div>
                        )}

                        {error && (
                            <div className="p-3 bg-danger-50 text-danger rounded-md text-small">
                                Failed to load editors. Please try again.
                            </div>
                        )}

                        {!isLoading && !error && (editors ?? []).length === 0 && (
                            <p className="text-small text-default-500 py-1">
                                No editors yet — only you can edit this set.
                            </p>
                        )}

                        {!isLoading && !error && (editors ?? []).length > 0 && (
                            <ul className="flex flex-col gap-2 max-h-56 overflow-y-auto">
                                {editors!.map((editor) => (
                                    <li
                                        key={editor.id}
                                        className="flex items-center justify-between gap-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <Avatar.Image src={editor.AvatarUrl} />
                                                <Avatar.Fallback>
                                                    {editor.FirstName.charAt(0)}
                                                    {editor.LastName.charAt(0)}
                                                </Avatar.Fallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="text-medium text-foreground">
                                                    {editor.FirstName} {editor.LastName}
                                                </span>
                                                <span className="text-tiny text-default-500">
                                                    {editor.Email}
                                                </span>
                                            </div>
                                        </div>
                                        <Button
                                            isIconOnly
                                            variant="tertiary"
                                            size="sm"
                                            className="text-danger"
                                            aria-label={`Remove ${editor.FirstName} ${editor.LastName} from editing access`}
                                            onPress={() => handleRemove(editor.id)}
                                            isDisabled={isRemoving}
                                        >
                                            {removingId === editor.id ? (
                                                <Spinner size="sm" />
                                            ) : (
                                                <Trash2 className="w-4 h-4" />
                                            )}
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {removeError && (
                            <p className="text-tiny text-danger">{removeError}</p>
                        )}

                        <AddEditorModal
                            setId={questionSet.id}
                            existingEditorIds={(editors ?? []).map((editor) => editor.id)}
                        />
                    </div>
                </Popover.Dialog>
            </Popover.Content>
        </Popover>
    );
}
