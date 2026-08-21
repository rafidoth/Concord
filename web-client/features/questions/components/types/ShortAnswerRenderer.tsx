export function ShortAnswerRenderer({ question, submission, onChange }: any) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-lg font-medium">{question.prompt}</h3>
      <div className="mt-4">
        <textarea 
          placeholder="Write your answer..."
          value={submission?.answer || ""}
          onChange={(e) => onChange({ type: "sa", answer: e.target.value })}
          rows={4}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-y"
        />
      </div>
    </div>
  );
}
