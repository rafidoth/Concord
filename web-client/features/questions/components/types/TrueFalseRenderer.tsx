export function TrueFalseRenderer({ question, submission, onChange }: any) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-lg font-medium">{question.prompt}</h3>
      <div className="flex flex-col gap-2 mt-4">
        <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-default-100 cursor-pointer transition-colors">
          <input 
            type="radio" 
            name={`question-${question.id}`} 
            value="true" 
            checked={submission?.answer === true}
            onChange={() => onChange({ type: "tf", answer: true })}
            className="w-4 h-4 text-primary"
          />
          <span>True</span>
        </label>
        <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-default-100 cursor-pointer transition-colors">
          <input 
            type="radio" 
            name={`question-${question.id}`} 
            value="false" 
            checked={submission?.answer === false}
            onChange={() => onChange({ type: "tf", answer: false })}
            className="w-4 h-4 text-primary"
          />
          <span>False</span>
        </label>
      </div>
    </div>
  );
}
