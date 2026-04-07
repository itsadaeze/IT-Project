"use client";

import { useState } from "react";
import { SessionSummaryCard } from "@/components/interview/SessionSummaryCard";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SessionSummary } from "@/types/interview";
import Link from "next/link";

export default function SummaryPage() {
  const [summary] = useState<SessionSummary | null>(() => {
    if (typeof window === "undefined") return null;
    const saved = sessionStorage.getItem("sessionSummary");
    if (!saved) return null;
    try {
      return JSON.parse(saved) as SessionSummary;
    } catch {
      return null;
    }
  });

  if (!summary) {
    return (
      <div className="px-6 py-10">
        <Card className="mx-auto max-w-3xl space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">No session summary yet</h1>
          <p className="text-slate-600">Complete an interview session first, then your summary will appear here.</p>
          <Link href="/roles">
            <Button>Start Practice</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="px-6 py-8">
      <SessionSummaryCard summary={summary} />
    </div>
  );
}
