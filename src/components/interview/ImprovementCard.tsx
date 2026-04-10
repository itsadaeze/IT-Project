"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { ImprovementResult } from "@/types/interview";
import { Button } from "@/components/ui/Button";
import { cleanModelText } from "@/utils/textClean";

export function ImprovementCard({ improvement }: { improvement: ImprovementResult }) {
  const [copied, setCopied] = useState(false);

  const copyText = async () => {
    await navigator.clipboard.writeText(improvement.improvedAnswer);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-slate-900">Improved Answer</h3>
        <Button variant="secondary" onClick={copyText}>
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <p className="rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
        {cleanModelText(improvement.improvedAnswer)}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <h4 className="font-semibold text-slate-800">Changes Made</h4>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-700">
            {improvement.changesMade.map((item) => (
              <li key={item}>{cleanModelText(item)}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-800">Learning Tips</h4>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-700">
            {improvement.learningTips.map((item) => (
              <li key={item}>{cleanModelText(item)}</li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
