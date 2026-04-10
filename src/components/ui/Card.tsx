import { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={`rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm ${className}`}
    >
      {children}
    </section>
  );
}
