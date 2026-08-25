


export const clamp = (userSelectedPage: number, maximumPossiblePage: number) => {
    return Math.min(userSelectedPage, maximumPossiblePage)
}

export type PaginationItemType = number | "start-ellipsis" | "end-ellipsis";

const ELLIPSIS_THRESHOLD = 7;
const SECOND_FROM_FIRST = 2;
const SECOND_FROM_LAST = (totalPage: number) => totalPage - 1;

export function generatePaginationSequence(
    totalPages: number,
    currentPage: number
): PaginationItemType[] {
    if (totalPages <= ELLIPSIS_THRESHOLD) {
        return getAllPages(totalPages);
    }

    return getPagesWithEllipsis(totalPages, currentPage);
}

function getAllPages(totalPages: number): PaginationItemType[] {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
}

function getPagesWithEllipsis(
    totalPages: number,
    currentPage: number
): PaginationItemType[] {
    const { start, end } = getMiddleWindow(totalPages, currentPage);
    const sequence: PaginationItemType[] = [];
    sequence.push(1)

    if (hasGapBeforeWindow(start))
        sequence.push("start-ellipsis");

    sequence.push(...getRange(start, end));

    if (hasGapAfterWindow(end, totalPages))
        sequence.push("end-ellipsis");

    sequence.push(totalPages);
    return sequence;
}

function getMiddleWindow(totalPages: number, currentPage: number): { start: number; end: number } {
    const start = Math.max(SECOND_FROM_FIRST, currentPage - 1);
    const end = Math.min(SECOND_FROM_LAST(totalPages), currentPage + 1);
    return { start, end };
}

function hasGapBeforeWindow(windowStart: number): boolean {
    return windowStart > SECOND_FROM_FIRST;
}

function hasGapAfterWindow(windowEnd: number, totalPages: number): boolean {
    return windowEnd < SECOND_FROM_LAST(totalPages)
}

function getRange(start: number, end: number): number[] {
    const range: number[] = [];
    for (let page = start; page <= end; page++) {
        range.push(page);
    }
    return range;
}
