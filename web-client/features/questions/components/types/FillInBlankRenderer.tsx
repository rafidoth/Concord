export function FillInBlankRenderer({ question, submission, onChange }: any) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-lg font-medium">{question.prompt}</h3>
      <div className="mt-4">
        <input 
          type="text" 
          placeholder="Type your answer here..."
          value={submission?.answer || ""}
          onChange={(e) => onChange({ type: "fib", answer: e.target.value })}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
    </div>
  );
}
