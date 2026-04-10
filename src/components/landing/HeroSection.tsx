import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-2 md:py-20">
      <div className="space-y-6">
        <p className="inline-flex rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-sm font-medium text-indigo-700">
          AI-Powered Interview Coaching
        </p>
        <h1 className="max-w-xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Smart AI Interview Practice Platform
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-slate-600">
          Practice role-specific interview questions, get structured feedback, and improve your answers
          with clear coaching.
        </p>
        <Link href="/roles">
          <Button className="px-6 py-3 text-base">Start Practice</Button>
        </Link>
      </div>
      <Card className="space-y-3 border-indigo-100 bg-linear-to-br from-white to-indigo-50/60">
        <h2 className="text-xl font-semibold text-slate-900">How it works in 3 steps</h2>
        <ol className="space-y-3 text-slate-700">
          <li className="rounded-lg bg-white/70 px-3 py-2">1. Choose your target role.</li>
          <li className="rounded-lg bg-white/70 px-3 py-2">2. Answer one interview question at a time in text.</li>
          <li className="rounded-lg bg-white/70 px-3 py-2">
            3. Review AI scoring, suggestions, and an improved version of your answer.
          </li>
        </ol>
      </Card>
    </section>
  );
}
