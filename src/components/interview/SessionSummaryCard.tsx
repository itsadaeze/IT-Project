import Link from "next/link";
import { SessionSummary } from "@/types/interview";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cleanModelText } from "@/utils/textClean";

export function SessionSummaryCard({ summary }: { summary: SessionSummary }) {
  return (
    <>
    <Card className="mx-auto mt-10 max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Session Complete</h1>
        <p className="mt-1 text-slate-600">Role practiced: {summary.role}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Questions Completed</p>
          <p className="text-2xl font-bold text-slate-900">{summary.completedQuestions}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Average Overall Score</p>
          <p className="text-2xl font-bold text-slate-900">{summary.averageOverallScore}/100</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Average Confidence</p>
          <p className="text-2xl font-bold text-slate-900">{summary.averageConfidenceScore}/100</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <h2 className="font-semibold text-slate-900">Key Strengths</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-700">
            {summary.keyStrengths.map((item) => (
              <li key={item}>{cleanModelText(item)}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-slate-900">Areas to Improve</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-700">
            {summary.keyAreasForImprovement.map((item) => (
              <li key={item}>{cleanModelText(item)}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="rounded-xl bg-indigo-50 p-4 text-sm text-indigo-800">
        {cleanModelText(summary.motivationalNote)}
      </p>

      <Link href="/roles">
        <Button>Start New Session</Button>
      </Link>
    </Card>
    </>
  );
}
