export function StatusMessage({ text, type = "info" }: { text: string; type?: "info" | "error" }) {
  const classes =
    type === "error" ? "border-rose-200 bg-rose-50 text-rose-700" : "border-slate-200 bg-slate-50 text-slate-700";

  return <p className={`rounded-lg border px-3 py-2 text-sm ${classes}`}>{text}</p>;
}
