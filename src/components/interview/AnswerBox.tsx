type Props = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function AnswerBox({ value, onChange, disabled }: Props) {
  return (
    <div>
      <label htmlFor="answer" className="mb-2 block text-sm font-medium text-slate-700">
        Your answer
      </label>
      <textarea
        id="answer"
        value={value}
        maxLength={2500}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-48 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none ring-indigo-500 focus:ring disabled:bg-slate-100"
        placeholder="Write your interview answer here..."
      />
      <p className="mt-2 text-xs text-slate-500">
        Tip: keep your answer focused, structured, and specific. ({value.length}/2500)
      </p>
    </div>
  );
}
