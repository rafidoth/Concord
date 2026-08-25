"use client";

import {Surface} from "@heroui/react";
import {Question} from "../types";
import {MCQComponent} from "./MCQComponent";
import {FIBComponent} from "./FIBComponent";
import {TFComponent} from "./TFComponent";
import {SQComponent} from "./SQComponent";
import {EditQuestionModal} from "./EditQuestionModal";
import {DeleteQuestionModal} from "./DeleteQuestionModal";

interface QuestionCardProps {
    question: Question;
    setId: string;
    isOwner?: boolean;
}

export function QuestionCard({question, setId, isOwner = false}: QuestionCardProps) {
    // Pick badge color based on difficulty
    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case "Easy":
                return "bg-success-100 text-success-700";
            case "Medium":
                return "bg-warning-100 text-warning-700";
            case "Hard":
                return "bg-danger-100 text-danger-700";
            default:
                return "bg-default-100 text-default-700";
        }
    };

    return (
        <Surface className="w-full mb-6 shadow-small rounded-2xl flex flex-col overflow-hidden">
            <div className="flex gap-3 justify-between p-4 bg-default-50/50">
                <div className="flex gap-3 items-center">
                    <div
                        className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-bold">
                        {question.position}
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm text-default-500 uppercase tracking-wider font-semibold">
                            {question.type} Question
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${getDifficultyColor(question.difficulty)}`}>
                        {question.difficulty}
                    </span>
                    {isOwner && (
                        <>
                            <EditQuestionModal question={question} setId={setId} />
                            <DeleteQuestionModal questionId={question.id} setId={setId} />
                        </>
                    )}
                </div>
            </div>

            <hr className="border-divider"/>

            <div className="p-6">
                {question.type !== "FIB" && (
                    <h3 className="text-xl font-medium text-foreground mb-4">
                        {question.questionText}
                    </h3>
                )}

                {question.type === "MCQ" && <MCQComponent question={question}/>}
                {question.type === "FIB" && <FIBComponent question={question}/>}
                {question.type === "TF" && <TFComponent question={question}/>}
                {question.type === "SQ" && <SQComponent question={question}/>}
            </div>
        </Surface>
    );
}
