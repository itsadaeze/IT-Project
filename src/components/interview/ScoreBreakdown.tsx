import { EvaluationResult } from "@/types/interview";

const scoreItems = (result: EvaluationResult) => [
  { label: "Overall", score: result.overallScore },
  { label: "Clarity", score: result.clarityScore },
  { label: "Structure", score: result.structureScore },
  { label: "Relevance", score: result.relevanceScore },
  { label: "Confidence", score: result.confidenceScore },
];

export function ScoreBreakdown({ result }: { result: EvaluationResult }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {scoreItems(result).map((item) => (
        <div key={item.label} className="rounded-lg bg-slate-50 p-3">
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="text-slate-700">{item.label}</span>
            <span className="font-semibold text-slate-900">{item.score}/100</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200">
            <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${item.score}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
