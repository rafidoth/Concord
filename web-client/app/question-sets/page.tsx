import { QuestionSetsTable } from "@/features/question-sets/components/QuestionSetsTable";

export default function QuestionSetsPage() {
    return (
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">My Question Sets</h1>
                <p className="text-default-500">Manage and organize all your interactive question sets.</p>
            </div>
            
            <QuestionSetsTable />
        </div>
    );
}
