import { Pagination } from "@heroui/react";
import { useQuestionSetsStore } from "../store/useQuestionSetsStore";
import { PaginatedResponse, QuestionSet } from "../types";
import { generatePaginationSequence } from "./PaginationUtility";

interface QuestionSetPaginationProps {
    data: PaginatedResponse<QuestionSet>;
    userSelectedPage: number;
}

function PaginationSummaryText({ data, userSelectedPage }: QuestionSetPaginationProps) {
    return (
        <Pagination.Summary className="text-default-500 text-sm mr-4">
            Showing{" "}
            {data.totalPagesCount === 0
                ? 0
                : (userSelectedPage - 1) * data.pageSize + 1}
            –{Math.min(userSelectedPage * data.pageSize, data.totalPagesCount)} of {data.totalPagesCount}
        </Pagination.Summary>
    );
}

function PaginationSequenceItems({ data, userSelectedPage }: QuestionSetPaginationProps) {
    const { setPage } = useQuestionSetsStore();
    
    return (
        <>
            {generatePaginationSequence(data.totalPagesCount, userSelectedPage).map((item) =>
                typeof item === "number" ? (
                    <Pagination.Item key={item}>
                        <Pagination.Link
                            isActive={item === userSelectedPage}
                            onPress={() => setPage(item)}
                        >
                            {item}
                        </Pagination.Link>
                    </Pagination.Item>
                ) : (
                    <Pagination.Item key={item}>
                        <Pagination.Ellipsis />
                    </Pagination.Item>
                )
            )}
        </>
    );
}

export default function QuestionSetPagination({ data, userSelectedPage }: QuestionSetPaginationProps) {
    const { setPage } = useQuestionSetsStore();

    return (
        <div className="flex justify-end">
            <Pagination>
                <PaginationSummaryText data={data} userSelectedPage={userSelectedPage} />
                <Pagination.Content>
                    <Pagination.Previous
                        onPress={() => setPage(Math.max(1, userSelectedPage - 1))}
                        isDisabled={userSelectedPage <= 1}
                    >
                        <Pagination.PreviousIcon />
                    </Pagination.Previous>
                    
                    <PaginationSequenceItems data={data} userSelectedPage={userSelectedPage} />
                    
                    <Pagination.Next
                        onPress={() => setPage(Math.min(data.totalPagesCount, userSelectedPage + 1))}
                        isDisabled={userSelectedPage >= data.totalPagesCount}
                    >
                        <Pagination.NextIcon />
                    </Pagination.Next>
                </Pagination.Content>
            </Pagination>
        </div>
    );
}
