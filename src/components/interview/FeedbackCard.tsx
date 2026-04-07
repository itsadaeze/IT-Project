import { Card } from "@/components/ui/Card";
import { EvaluationResult } from "@/types/interview";
import { ScoreBreakdown } from "./ScoreBreakdown";

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold text-slate-800">{title}</h4>
      <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-700">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function FeedbackCard({ result }: { result: EvaluationResult }) {
  return (
    <Card className="space-y-5">
      <h3 className="text-xl font-semibold text-slate-900">Feedback</h3>
      <ScoreBreakdown result={result} />
      <div className="grid gap-4 md:grid-cols-3">
        <ListBlock title="Strengths" items={result.strengths} />
        <ListBlock title="Weaknesses" items={result.weaknesses} />
        <ListBlock title="Suggestions" items={result.suggestions} />
      </div>
      <p className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-800">{result.summary}</p>
    </Card>
  );
}
