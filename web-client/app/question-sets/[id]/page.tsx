"use client";

import { useQuestionSet } from "@/features/single-question-set/api";
import { useParams, useRouter } from "next/navigation";
import { Button, Spinner } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import { QuestionList } from "@/features/questions/components/QuestionList";
import { CreateQuestionModal } from "@/features/create-question/components/CreateQuestionModal";
import { EditableTitle } from "@/features/single-question-set/components/EditableTitle";
import { EditableVisibility } from "@/features/single-question-set/components/EditableVisibility";
import { SharePopover } from "@/features/set-editors/components/SharePopover";
import Image from "next/image";

export default function QuestionSetDetailPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;

    const { data: questionSet, isLoading, error } = useQuestionSet(id);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error || !questionSet) {
        return (
            <div className="max-w-4xl mx-auto flex flex-col items-start gap-4">
                <Button variant="tertiary" onPress={() => router.back()}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
                <div className="w-full p-4 bg-danger-50 text-danger rounded-md">
                    Failed to load Question Set details. It may not exist.
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
            <div>
                <Button
                    variant="tertiary"
                    onPress={() => router.push("/question-sets")}
                    className="mb-4 -ml-4 text-default-500"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Question Sets
                </Button>

                <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                        <EditableTitle questionSet={questionSet} />
                        <SharePopover questionSet={questionSet} />
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="flex gap-2 items-center">
                            <Image
                                src={questionSet.author.AvatarUrl}
                                width={32}
                                height={32}
                                alt={`${questionSet.author.FirstName} ${questionSet.author.LastName}`}
                                className="rounded-full object-cover ring-2 ring-default-200"
                            />

                            <p className="text-md text-default-500 mt-1">
                                <span className="font-medium text-default-700">
                                    {questionSet.author.FirstName} {questionSet.author.LastName}
                                </span>
                            </p>
                        </div>

                        <EditableVisibility questionSet={questionSet} />
                    </div>
                </div>
            </div>

            <div className="w-full">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Questions</h2>
                    <CreateQuestionModal setId={questionSet.id} />
                </div>
                <QuestionList setId={questionSet.id} isOwner={true} />
            </div>
        </div>
    );
}
