import { McqRenderer } from "./types/McqRenderer";
import { TrueFalseRenderer } from "./types/TrueFalseRenderer";
import { FillInBlankRenderer } from "./types/FillInBlankRenderer";
import { ShortAnswerRenderer } from "./types/ShortAnswerRenderer";

const RENDERERS: Record<string, React.FC<any>> = {
  mcq: McqRenderer,
  tf: TrueFalseRenderer,
  fib: FillInBlankRenderer,
  sa: ShortAnswerRenderer,
};

export function QuestionRenderer({ question, submission, onChange }: any) {
  const Component = RENDERERS[question.kind?.toLowerCase()];
  
  if (!Component) {
    return <div className="p-4 border border-danger text-danger rounded-lg">Unsupported question type: {question.kind}</div>;
  }
  
  return (
    <div className="p-6 bg-content1 border border-divider rounded-large shadow-small">
      <Component question={question} submission={submission} onChange={onChange} />
    </div>
  );
}
