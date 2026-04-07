"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ROLE_OPTIONS } from "@/utils/roles";

export function RoleSelector() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState(ROLE_OPTIONS[0].label);
  const [customRole, setCustomRole] = useState("");

  const finalRole = useMemo(() => customRole.trim() || selectedRole, [customRole, selectedRole]);

  return (
    <Card className="mx-auto mt-10 max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900">Choose Your Practice Role</h1>
      <p className="mt-2 text-slate-600">
        Select a role below or enter a custom role to personalize your interview session.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {ROLE_OPTIONS.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => {
              setSelectedRole(role.label);
              setCustomRole("");
            }}
            className={`rounded-xl border p-4 text-left transition ${
              selectedRole === role.label && !customRole
                ? "border-indigo-600 bg-indigo-50"
                : "border-slate-200 bg-white hover:bg-slate-50"
            }`}
          >
            <h2 className="font-semibold text-slate-900">{role.label}</h2>
            <p className="text-sm text-slate-600">{role.description}</p>
          </button>
        ))}
      </div>

      <label htmlFor="custom-role" className="mt-6 block text-sm font-medium text-slate-700">
        Optional custom role
      </label>
      <input
        id="custom-role"
        value={customRole}
        onChange={(event) => setCustomRole(event.target.value)}
        maxLength={80}
        placeholder="e.g. Business Analyst Intern"
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-slate-900 outline-none ring-indigo-500 focus:ring"
      />

      <div className="mt-6 flex justify-end">
        <Button onClick={() => router.push(`/session?role=${encodeURIComponent(finalRole)}`)}>
          Start Interview Session
        </Button>
      </div>
    </Card>
  );
}
