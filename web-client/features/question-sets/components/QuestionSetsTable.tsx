"use client";

import {useQuestionSets} from "@/features/question-sets/api";
import {useQuestionSetsStore} from "../store/useQuestionSetsStore";
import {Input, Spinner, Table} from "@heroui/react";
import {Search} from "lucide-react";

export function QuestionSetsTable() {
    const {data: questionSets, isLoading, error} = useQuestionSets();
    const {searchQuery, setSearchQuery} = useQuestionSetsStore();

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Spinner size="lg"/>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 bg-danger-50 text-danger rounded-md">
                Error loading question sets. Please try again.
            </div>
        );
    }

    const filteredSets = (questionSets || []).filter((qs) =>
        qs.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        qs.author.FirstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        qs.author.LastName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <div className="relative w-full max-w-[300px]">
                    <Search
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-default-300 w-4 h-4 z-10"/>
                    <Input
                        className="w-full pl-10"
                        placeholder="Search question sets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <Table>
                <Table.ScrollContainer>
                    <Table.Content aria-label="Question Sets Table" className="min-w-[600px]">
                        <Table.Header>
                            <Table.Column isRowHeader>Title</Table.Column>
                            <Table.Column>Author</Table.Column>
                            <Table.Column>Visibility</Table.Column>
                            <Table.Column>Last Modified</Table.Column>
                        </Table.Header>
                        <Table.Body
                            items={filteredSets}
                            renderEmptyState={() => (
                                <div className="text-center p-6 text-default-500">No question sets found.</div>
                            )}
                        >
                            {(qs) => (
                                <Table.Row
                                    key={qs.id}
                                    className="cursor-pointer hover:bg-default-100 transition-colors"
                                    href={`/question-sets/${qs.id}`}
                                >
                                    <Table.Cell className="font-medium text-foreground">{qs.title}</Table.Cell>
                                    <Table.Cell
                                        className="text-default-600">{qs.author.FirstName + " " + qs.author.LastName}</Table.Cell>
                                    <Table.Cell>
                                            <span
                                                className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                    qs.visibility === "Public"
                                                        ? "bg-success-100 text-success-700"
                                                        : qs.visibility === "Private"
                                                            ? "bg-danger-100 text-danger-700"
                                                            : "bg-primary-100 text-primary-700"
                                                }`}
                                            >
                                                {qs.visibility}
                                            </span>
                                    </Table.Cell>
                                    <Table.Cell className="text-default-500">
                                        {new Date(qs.lastModified).toLocaleDateString(undefined, {
                                            year: "numeric",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </Table.Cell>
                                </Table.Row>
                            )}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
        </div>
    );
}
