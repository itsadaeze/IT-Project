import { Card } from "@/components/ui/Card";
import { EvaluationResult } from "@/types/interview";
import { cleanModelText } from "@/utils/textClean";
import { ScoreBreakdown } from "./ScoreBreakdown";

function ListBlock({
  title,
  items,
  tone,
  className = "",
}: {
  title: string;
  items: string[];
  tone: "success" | "danger" | "info";
  className?: string;
}) {
  const toneClasses =
    tone === "success"
      ? "border-emerald-200 bg-emerald-50/70"
      : tone === "danger"
        ? "border-rose-200 bg-rose-50/70"
        : "border-sky-200 bg-sky-50/70";
  const icon = tone === "success" ? "✓" : tone === "danger" ? "!" : "→";

  return (
    <div className={`rounded-2xl border p-5 ${toneClasses} ${className}`}>
      <h4 className="flex items-center gap-2 font-semibold text-slate-800">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-xs shadow-sm">
          {icon}
        </span>
        {title}
      </h4>
      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
            <span>{cleanModelText(item)}</span>
          </li>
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
      <div className="grid gap-4 md:grid-cols-2">
        <ListBlock title="Strengths" items={result.strengths} tone="success" />
        <ListBlock title="Weaknesses" items={result.weaknesses} tone="danger" />
        <ListBlock
          title="Suggestions"
          items={result.suggestions}
          tone="info"
          className="md:col-span-2"
        />
      </div>
      <p className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm leading-relaxed text-indigo-900">
        {cleanModelText(result.summary)}
      </p>
    </Card>
  );
}
