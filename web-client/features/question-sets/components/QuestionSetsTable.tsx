"use client";

import { Button, Spinner } from "@heroui/react";
import { useQuestionSets } from "@/features/question-sets/api";
import { useQuestionSetsStore } from "../store/useQuestionSetsStore";
import { clamp } from "./PaginationUtility";
import QuestionSetPagination from "./QuestionSetPagination";
import { QuestionSetFilters } from "./QuestionSetFilters";
import { QuestionSetDataTable } from "./QuestionSetDataTable";
import { useRouter } from "next/navigation";

function LoadingState() {
    return (
        <div className="flex justify-center items-center h-64">
            <Spinner size="lg" />
        </div>
    );
}

function ErrorState() {
    return (
        <div className="p-4 bg-danger-50 text-danger rounded-md">
            Error loading question sets. Please try again.
        </div>
    );
}

export function QuestionSetsTable() {
    const router = useRouter()
    const { page, pageSize, search, visibility, sortBy, sortDirection } = useQuestionSetsStore();

    const { data, isPending, error } = useQuestionSets({
        page,
        pageSize,
        search,
        visibility,
        sortBy,
        sortDirection,
    });

    if (isPending && !data) {
        return <LoadingState />;
    }

    if (error) {
        return <ErrorState />;
    }

    const safePage = clamp(page, data!.totalPagesCount);


    return (
        <div className="flex flex-col gap-4">
            <QuestionSetFilters />
            <Button variant="outline" onClick={() => router.push("/question-sets/new")}>Create New</Button>
            <QuestionSetDataTable data={data!} />
            <QuestionSetPagination data={data!} userSelectedPage={safePage} />
        </div >
    );
}
