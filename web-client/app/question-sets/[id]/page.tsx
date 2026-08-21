"use client";

import { useQuestionSet } from "@/lib/api/question-sets";
import { useParams, useRouter } from "next/navigation";
import { Spinner, Button } from "@heroui/react";
import { ArrowLeft } from "lucide-react";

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
                    onPress={() => router.push('/question-sets')} 
                    className="mb-4 -ml-4 text-default-500"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Question Sets
                </Button>
                
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">{questionSet.title}</h1>
                        <p className="text-default-500">Created by {questionSet.author}</p>
                    </div>
                    
                    <span className={`px-3 py-1.5 text-sm font-medium rounded-full ${
                        questionSet.visibility === "Public" ? "bg-success-100 text-success-700" :
                        questionSet.visibility === "Private" ? "bg-danger-100 text-danger-700" :
                        "bg-primary-100 text-primary-700"
                    }`}>
                        {questionSet.visibility}
                    </span>
                </div>
            </div>

            <div className="bg-content1 rounded-large shadow-small p-8 border border-divider min-h-[400px]">
                <h2 className="text-xl font-semibold mb-4">Question Set Editor</h2>
                <p className="text-default-500">
                    This is where you would view and edit the individual questions inside this set.
                    <br/><br/>
                    <strong>Set ID:</strong> {questionSet.id} <br/>
                    <strong>Last Modified:</strong> {new Date(questionSet.lastModified).toLocaleString()}
                </p>
            </div>
        </div>
    );
}
