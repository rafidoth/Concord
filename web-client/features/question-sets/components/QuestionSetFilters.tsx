"use client";

import { Button, Input, Label, ListBox, Select } from "@heroui/react";
import { Search } from "lucide-react";
import { useQuestionSetsStore } from "../store/useQuestionSetsStore";
import { VISIBILITY_OPTIONS, type QuestionSetVisibility } from "../types";

function SearchInputFilter() {
    const { search, setSearch } = useQuestionSetsStore();

    return (
        <div className="relative w-full max-w-[300px]">
            <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-default-300 w-4 h-4 z-10"
            />
            <Input
                className="w-full pl-10"
                placeholder="Search question sets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
}

function VisibilitySelectFilter() {
    const { visibility, setVisibility } = useQuestionSetsStore();

    return (
        <Select
            value={visibility}
            onChange={(key) => setVisibility(key as QuestionSetVisibility | "All")}
            className="w-[170px]"
            variant="secondary"
            aria-label="Filter by visibility"
        >
            <Label className="sr-only">Visibility</Label>
            <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
                <ListBox>
                    <ListBox.Item id="All" textValue="All Visibilities">
                        All Visibilities
                        <ListBox.ItemIndicator />
                    </ListBox.Item>
                    {VISIBILITY_OPTIONS.map((option) => (
                        <ListBox.Item key={option} id={option} textValue={option}>
                            {option}
                            <ListBox.ItemIndicator />
                        </ListBox.Item>
                    ))}
                </ListBox>
            </Select.Popover>
        </Select>
    );
}

export function QuestionSetFilters() {
    return (
        <div className="flex flex-wrap items-center gap-3">
            <SearchInputFilter />
            <VisibilitySelectFilter />
        </div>
    );
}
