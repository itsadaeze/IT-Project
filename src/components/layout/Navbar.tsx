import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
          Smart AI Interview
        </Link>
        <Link
          href="/roles"
          className="rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:from-indigo-500 hover:to-violet-500"
        >
          Start Practice
        </Link>
      </nav>
    </header>
  );
}
