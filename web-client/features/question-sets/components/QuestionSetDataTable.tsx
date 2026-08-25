"use client";

import { Button, Table } from "@heroui/react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { useQuestionSetsStore } from "../store/useQuestionSetsStore";
import { type QuestionSet, type QuestionSetSortField, type QuestionSetVisibility, type PaginatedResponse } from "../types";

const VISIBILITY_STYLES: Record<QuestionSetVisibility, string> = {
    Public: "bg-success-100 text-success-700",
    Private: "bg-danger-100 text-danger-700",
    Unlisted: "bg-warning-100 text-warning-700",
};

function SortableColumnHeader({ field, label }: { field: QuestionSetSortField; label: string }) {
    const { sortBy, sortDirection, toggleSort } = useQuestionSetsStore();
    const isCurrentlySorted = sortBy === field;
    const SortIcon = isCurrentlySorted ? (sortDirection === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;

    return (
        <button
            type="button"
            onClick={() => toggleSort(field)}
            className={`flex items-center gap-1.5 transition-colors cursor-pointer ${isCurrentlySorted ? "text-foreground" : "text-default-500 hover:text-foreground"
                }`}
        >
            {label}
            <SortIcon className={`w-3.5 h-3.5 ${isCurrentlySorted ? "text-primary" : "text-default-400"}`} />
        </button>
    );
}

function EmptyStateMessage() {
    const { search, visibility, reset } = useQuestionSetsStore();
    const hasActiveFilters = search.trim() !== "" || visibility !== "All";

    return (
        <div className="flex flex-col items-center gap-3 p-6 text-default-500">
            <span>
                {hasActiveFilters
                    ? "No question sets match your filters."
                    : "No question sets found."}
            </span>
            {hasActiveFilters && (
                <Button variant="tertiary" size="sm" onPress={reset}>
                    Clear filters
                </Button>
            )}
        </div>
    );
}

function DataTableRow({ questionSet }: { questionSet: QuestionSet }) {
    return (
        <Table.Row
            key={questionSet.id}
            className="cursor-pointer hover:bg-default-100 transition-colors"
            href={`/question-sets/${questionSet.id}`}
        >
            <Table.Cell className="font-medium text-foreground">{questionSet.title}</Table.Cell>
            <Table.Cell className="text-default-600">
                {questionSet.author.FirstName + " " + questionSet.author.LastName}
            </Table.Cell>
            <Table.Cell>
                <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${VISIBILITY_STYLES[questionSet.visibility]
                        }`}
                >
                    {questionSet.visibility}
                </span>
            </Table.Cell>
            <Table.Cell className="text-default-500">
                {new Date(questionSet.lastModified).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                })}
            </Table.Cell>
        </Table.Row>
    );
}

interface QuestionSetDataTableProps {
    data: PaginatedResponse<QuestionSet>;
}

export function QuestionSetDataTable({ data }: QuestionSetDataTableProps) {
    return (
        <Table>
            <Table.ScrollContainer>
                <Table.Content aria-label="Question Sets Table" className="min-w-[600px]">
                    <Table.Header>
                        <Table.Column isRowHeader>
                            <SortableColumnHeader field="title" label="Title" />
                        </Table.Column>
                        <Table.Column>
                            <SortableColumnHeader field="author" label="Author" />
                        </Table.Column>
                        <Table.Column>
                            <SortableColumnHeader field="visibility" label="Visibility" />
                        </Table.Column>
                        <Table.Column>
                            <SortableColumnHeader field="lastModified" label="Last Modified" />
                        </Table.Column>
                    </Table.Header>
                    <Table.Body
                        items={data.items}
                        renderEmptyState={() => <EmptyStateMessage />}
                    >
                        {(questionSet) => <DataTableRow questionSet={questionSet} />}
                    </Table.Body>
                </Table.Content>
            </Table.ScrollContainer>
        </Table>
    );
}
