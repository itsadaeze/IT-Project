"use client";

import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnswerBox } from "@/components/interview/AnswerBox";
import { FeedbackCard } from "@/components/interview/FeedbackCard";
import { ImprovementCard } from "@/components/interview/ImprovementCard";
import { ProgressIndicator } from "@/components/interview/ProgressIndicator";
import { QuestionCard } from "@/components/interview/QuestionCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { StatusMessage } from "@/components/ui/StatusMessage";
import { useInterviewSession } from "@/hooks/useInterviewSession";
import { MAX_QUESTIONS_PER_SESSION } from "@/utils/roles";

function SessionContent() {
  const router = useRouter();
  const params = useSearchParams();
  const role = params.get("role") ?? "";
  const {
    entries,
    currentQuestion,
    currentAnswer,
    currentEvaluation,
    currentImprovement,
    status,
    error,
    progress,
    setCurrentAnswer,
    submitAnswer,
    improveAnswer,
    retryCurrentAnswer,
    saveCurrentEntryAndContinue,
    loadNextQuestion,
    buildSummary,
    clearError,
  } = useInterviewSession(role);

  const isBusy = useMemo(() => status !== "idle", [status]);
  const isAnswerLongEnough = useMemo(() => currentAnswer.trim().length >= 8, [currentAnswer]);
  const hasAnswerInput = useMemo(() => currentAnswer.trim().length > 0, [currentAnswer]);

  if (!role) {
    return (
      <div className="mx-auto mt-10 max-w-3xl px-6">
        <StatusMessage text="No role selected. Please choose a role to begin." type="error" />
      </div>
    );
  }

  const handleEndSession = async () => {
    if (!entries.length) {
      router.push("/roles");
      return;
    }

    try {
      const summary = await buildSummary();
      sessionStorage.setItem("sessionSummary", JSON.stringify(summary));
      router.push("/summary");
    } catch {
      sessionStorage.removeItem("sessionSummary");
      router.push("/summary");
    }
  };

  const handleNextQuestion = () => {
    saveCurrentEntryAndContinue();
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-[300px_1fr] lg:py-10">
      <aside className="space-y-4">
        <ProgressIndicator current={progress.current} total={MAX_QUESTIONS_PER_SESSION} />
        <Card className="border-indigo-100">
          <h2 className="font-semibold text-slate-900">Session details</h2>
          <p className="mt-1 text-sm text-slate-600">Role: {role}</p>
          <p className="text-sm text-slate-600">Completed: {progress.completed}</p>
        </Card>
      </aside>

      <section className="space-y-5">
        {error && (
          <div className="flex items-center justify-between gap-3">
            <StatusMessage text={error} type="error" />
            <Button variant="ghost" onClick={clearError}>
              Dismiss
            </Button>
          </div>
        )}

        {status === "loadingQuestion" && (
          <Card className="border-indigo-100 bg-linear-to-r from-white to-indigo-50/70">
            <LoadingSpinner label="Generating your next question..." />
          </Card>
        )}

        {currentQuestion && (
          <>
            <QuestionCard question={currentQuestion} role={role} />
            <Card className="space-y-4 border-indigo-100">
              <AnswerBox value={currentAnswer} onChange={setCurrentAnswer} disabled={isBusy} />
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={submitAnswer}
                  loading={status === "evaluating"}
                  disabled={!isAnswerLongEnough || isBusy}
                >
                  Submit Answer
                </Button>
                <Button
                  variant="secondary"
                  onClick={improveAnswer}
                  loading={status === "improving"}
                  disabled={!hasAnswerInput || isBusy}
                >
                  Improve My Answer
                </Button>
                <Button
                  variant="ghost"
                  onClick={retryCurrentAnswer}
                  disabled={!currentEvaluation || isBusy}
                >
                  Retry Current Answer
                </Button>
                <Button
                  variant="ghost"
                  onClick={handleNextQuestion}
                  disabled={!currentEvaluation || isBusy}
                >
                  Next Question
                </Button>
                <Button variant="danger" onClick={handleEndSession} disabled={isBusy}>
                  End Session
                </Button>
              </div>
            </Card>
          </>
        )}

        {currentEvaluation && <FeedbackCard result={currentEvaluation} />}
        {currentImprovement && <ImprovementCard improvement={currentImprovement} />}

        {!currentQuestion && status === "idle" && entries.length < MAX_QUESTIONS_PER_SESSION && (
          <Button onClick={loadNextQuestion}>Load Question</Button>
        )}

        {entries.length >= MAX_QUESTIONS_PER_SESSION && (
          <Card className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">Great work. Session is complete.</h2>
            <p className="text-slate-600">You can now view your final summary and improvement focus areas.</p>
            <Button onClick={handleEndSession}>View Session Summary</Button>
          </Card>
        )}
      </section>
    </div>
  );
}

export default function SessionPage() {
  return (
    <Suspense fallback={<div className="px-6 py-8 text-sm text-slate-600">Loading session...</div>}>
      <SessionContent />
    </Suspense>
  );
}
