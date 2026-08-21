export function McqRenderer({ question, submission, onChange }: any) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-lg font-medium">{question.prompt}</h3>
      <div className="flex flex-col gap-2 mt-4">
        {question.spec?.choices?.map((choice: any) => (
          <label key={choice.id} className="flex items-center gap-2 p-3 border rounded-lg hover:bg-default-100 cursor-pointer transition-colors">
            <input 
              type="radio" 
              name={`question-${question.id}`} 
              value={choice.id} 
              checked={submission?.choiceId === choice.id}
              onChange={(e) => onChange({ type: "mcq", choiceId: e.target.value })}
              className="w-4 h-4 text-primary"
            />
            <span>{choice.text}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
