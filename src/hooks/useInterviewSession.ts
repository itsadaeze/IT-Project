"use client";

import { useEffect, useMemo, useState } from "react";
import { interviewApi } from "@/lib/apiClient";
import {
  EvaluationResult,
  ImprovementResult,
  InterviewQuestion,
  SessionEntry,
  SessionSummary,
} from "@/types/interview";
import { MAX_QUESTIONS_PER_SESSION } from "@/utils/roles";

type SessionStatus = "idle" | "loadingQuestion" | "evaluating" | "improving";

export function useInterviewSession(role: string) {
  const [entries, setEntries] = useState<SessionEntry[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<InterviewQuestion | null>(null);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [currentEvaluation, setCurrentEvaluation] = useState<EvaluationResult | null>(null);
  const [currentImprovement, setCurrentImprovement] = useState<ImprovementResult | null>(null);
  const [status, setStatus] = useState<SessionStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const questionIndex = entries.length + 1;
  const isSessionComplete = entries.length >= MAX_QUESTIONS_PER_SESSION;

  useEffect(() => {
    if (!role || currentQuestion || isSessionComplete) {
      return;
    }

    void loadNextQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, currentQuestion, isSessionComplete]);

  const progress = useMemo(
    () => ({
      current: Math.min(questionIndex, MAX_QUESTIONS_PER_SESSION),
      total: MAX_QUESTIONS_PER_SESSION,
      completed: entries.length,
    }),
    [entries.length, questionIndex],
  );

  async function loadNextQuestion() {
    setStatus("loadingQuestion");
    setError(null);
    try {
      const askedQuestions = entries.map((entry) => entry.question.question);
      const response = await interviewApi.generateQuestion(role, questionIndex, askedQuestions);
      setCurrentQuestion({
        id: crypto.randomUUID(),
        role,
        question: response.question,
        type: response.type,
        index: questionIndex,
      });
      setCurrentAnswer("");
      setCurrentEvaluation(null);
      setCurrentImprovement(null);
    } catch {
      setError("Unable to load a new question. Please try again.");
    } finally {
      setStatus("idle");
    }
  }

  async function submitAnswer() {
    if (!currentQuestion) return;
    if (!currentAnswer.trim()) {
      setError("Please enter your answer before submitting.");
      return;
    }
    if (currentAnswer.trim().length < 8) {
      setError("Please write at least a short complete sentence before submitting.");
      return;
    }

    setStatus("evaluating");
    setError(null);
    try {
      const evaluation = await interviewApi.evaluateAnswer(
        role,
        currentQuestion.question,
        currentAnswer.trim(),
      );
      setCurrentEvaluation(evaluation);
    } catch {
      setError("Evaluation failed. Please retry your submission.");
    } finally {
      setStatus("idle");
    }
  }

  async function improveAnswer() {
    if (!currentQuestion) return;
    if (!currentAnswer.trim()) {
      setError("Write an answer first so we can improve it.");
      return;
    }
    if (currentAnswer.trim().length < 8) {
      setError("Please write a slightly longer answer so improvement can be meaningful.");
      return;
    }

    setStatus("improving");
    setError(null);
    try {
      const improvement = await interviewApi.improveAnswer(
        currentQuestion.question,
        currentAnswer.trim(),
      );
      setCurrentImprovement(improvement);
    } catch {
      setError("Could not improve your answer right now.");
    } finally {
      setStatus("idle");
    }
  }

  function retryCurrentAnswer() {
    setCurrentEvaluation(null);
    setCurrentImprovement(null);
    setError(null);
  }

  function saveCurrentEntryAndContinue() {
    if (!currentQuestion || !currentEvaluation) {
      setError("Submit your answer and review feedback first.");
      return;
    }

    const newEntry: SessionEntry = {
      question: currentQuestion,
      answer: currentAnswer.trim(),
      evaluation: currentEvaluation,
      improvement: currentImprovement ?? undefined,
    };
    setEntries((prev) => [...prev, newEntry]);
    setCurrentQuestion(null);
    setCurrentAnswer("");
    setCurrentEvaluation(null);
    setCurrentImprovement(null);
  }

  async function buildSummary(): Promise<SessionSummary> {
    const pendingEntry =
      currentQuestion && currentEvaluation
        ? {
            question: currentQuestion,
            answer: currentAnswer.trim(),
            evaluation: currentEvaluation,
            improvement: currentImprovement ?? undefined,
          }
        : null;
    const summaryEntries = pendingEntry ? [...entries, pendingEntry] : entries;
    return interviewApi.generateSummary(role, summaryEntries);
  }

  return {
    entries,
    currentQuestion,
    currentAnswer,
    currentEvaluation,
    currentImprovement,
    status,
    error,
    progress,
    isSessionComplete,
    setCurrentAnswer,
    submitAnswer,
    improveAnswer,
    retryCurrentAnswer,
    saveCurrentEntryAndContinue,
    loadNextQuestion,
    buildSummary,
    clearError: () => setError(null),
  };
}
