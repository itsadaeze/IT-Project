import { Card } from "@/components/ui/Card";
import { InterviewQuestion } from "@/types/interview";

export function QuestionCard({ question, role }: { question: InterviewQuestion; role: string }) {
  return (
    <Card>
      <p className="text-sm font-medium text-indigo-700">{role}</p>
      <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">{question.type}</p>
      <h2 className="mt-3 text-xl font-semibold leading-relaxed text-slate-900">{question.question}</h2>
    </Card>
  );
}
