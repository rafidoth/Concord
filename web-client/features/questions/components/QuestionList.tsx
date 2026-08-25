"use client";

import {useQuestionsBySetId} from "../api";
import {QuestionCard} from "./QuestionCard";
import {Spinner} from "@heroui/react";
import {Question} from "@/features/questions/types";

interface QuestionListProps {
    setId: string;
    isOwner?: boolean;
}

export function QuestionList({setId, isOwner = false}: QuestionListProps) {
    const {data: questions, isLoading, error} = useQuestionsBySetId(setId);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Spinner size="lg"/>
            </div>
        );
    }

    if (error || !questions) {
        return (
            <div className="p-4 bg-danger-50 text-danger rounded-md">
                Failed to load questions. Please try again.
            </div>
        );
    }

    if (questions.length === 0) {
        return (
            <div className="text-center p-8 bg-content1 border border-divider rounded-large text-default-500">
                No questions found for this set.
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-2">
            {questions.map((question: Question) => (
                <QuestionCard key={question.id} question={question} setId={setId} isOwner={isOwner}/>
            ))}
        </div>
    );
}
